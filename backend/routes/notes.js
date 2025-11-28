const express = require('express');
const Note = require('../models/Note');
const auth = require('../middleware/auth');
const crypto = require('crypto');

const router = express.Router();

// Get notes
router.get('/', auth, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user._id }).sort({ timestamp: -1 });
    res.send(notes);
  } catch (e) {
    res.status(500).send(e);
  }
});

// Create note
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, isEncrypted, tags } = req.body;
    const encryptedContent = isEncrypted ? encrypt(content) : content;
    const note = new Note({ userId: req.user._id, title, content: encryptedContent, isEncrypted, tags });
    await note.save();
    res.status(201).send(note);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Update note
router.patch('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
    if (!note) return res.status(404).send();
    const updates = Object.keys(req.body);
    const allowedUpdates = ['title', 'content', 'tags'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));
    if (!isValidOperation) return res.status(400).send({ error: 'Invalid updates!' });
    updates.forEach(update => note[update] = req.body[update]);
    await note.save();
    res.send(note);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Delete note
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!note) return res.status(404).send();
    res.send(note);
  } catch (e) {
    res.status(500).send(e);
  }
});

// Search notes
router.get('/search', auth, async (req, res) => {
  try {
    const query = req.query.q;
    const notes = await Note.find({
      userId: req.user._id,
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } }
      ]
    });
    res.send(notes);
  } catch (e) {
    res.status(500).send(e);
  }
});

function encrypt(text) {
  const cipher = crypto.createCipher('aes-256-cbc', process.env.ENCRYPTION_KEY);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

function decrypt(encrypted) {
  const decipher = crypto.createDecipher('aes-256-cbc', process.env.ENCRYPTION_KEY);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

module.exports = router;
