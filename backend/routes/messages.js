const express = require('express');
const Message = require('../models/Message');
const Note = require('../models/Note');
const auth = require('../middleware/auth');

const router = express.Router();

// Get messages
router.get('/', auth, async (req, res) => {
  try {
    const messages = await Message.find({ userId: req.user._id }).sort({ timestamp: -1 });
    res.send(messages);
  } catch (e) {
    res.status(500).send(e);
  }
});

// Send message to assistant
router.post('/assistant', auth, async (req, res) => {
  try {
    const { content, isVoice } = req.body;
    const keywords = extractKeywords(content);
    const userMessage = new Message({ userId: req.user._id, content, isVoice, keywords });
    await userMessage.save();

    const response = generateResponse(content, keywords);
    const assistantMessage = new Message({ userId: req.user._id, content: response, isAssistant: true });
    await assistantMessage.save();

    res.status(201).send({ userMessage, assistantMessage });
  } catch (e) {
    res.status(400).send(e);
  }
});

// Get suggestions
router.get('/suggestions', auth, async (req, res) => {
  try {
    const recentMessages = await Message.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(10);
    const notes = await Note.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(5);
    const suggestions = generateSuggestions(recentMessages, notes);
    res.send(suggestions);
  } catch (e) {
    res.status(500).send(e);
  }
});

function extractKeywords(text) {
  const keywords = ['work', 'study', 'reminder', 'todo', 'mood'];
  return keywords.filter(keyword => text.toLowerCase().includes(keyword));
}

function generateResponse(content, keywords) {
  if (keywords.includes('work')) return 'Sounds like you have work on your mind. How can I help with productivity?';
  if (keywords.includes('study')) return 'Studying is important! Do you need study tips or reminders?';
  if (keywords.includes('reminder')) return 'I can help set reminders. What do you need to remember?';
  if (keywords.includes('todo')) return 'Let\'s manage your tasks. What\'s on your todo list?';
  if (keywords.includes('mood')) return 'How are you feeling today? I\'m here to listen.';
  return 'I\'m here to help. What can I do for you?';
}

function generateSuggestions(messages, notes) {
  const suggestions = [];
  const workCount = messages.filter(m => m.keywords.includes('work')).length;
  if (workCount > 2) suggestions.push('You seem focused on work. Consider taking a break or viewing productivity tips.');
  const noteCount = notes.length;
  if (noteCount > 5) suggestions.push('You have many notes. Maybe review or organize them.');
  suggestions.push('View your conversation history.', 'Save a new note.');
  return suggestions;
}

module.exports = router;
