import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Container, Typography, Box, TextField, Button, Paper, List, ListItem, ListItemText, IconButton } from '@mui/material'
import { Mic, MicOff } from '@mui/icons-material'

function Chat() {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const fetchMessages = async () => {
    try {
      const response = await axios.get('/api/messages', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setMessages(response.data)
    } catch (err) {
      console.error('Failed to fetch messages')
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return
    try {
      const response = await axios.post('/api/messages/assistant', { content: newMessage, isVoice: false }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setMessages([...messages, response.data.userMessage, response.data.assistantMessage])
      setNewMessage('')
    } catch (err) {
      console.error('Failed to send message')
    }
  }

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser.')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => setIsListening(true)
      recognitionRef.current.onend = () => setIsListening(false)
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setNewMessage(transcript)
      }
      recognitionRef.current.start()
    }
  }

  const speakMessage = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Chat with AI Assistant
        </Typography>
        <Paper sx={{ height: 400, overflow: 'auto', p: 2, mb: 2 }}>
          <List>
            {messages.map(message => (
              <ListItem key={message._id}>
                <ListItemText
                  primary={message.isAssistant ? 'AI Assistant' : 'You'}
                  secondary={message.content}
                />
                {message.isAssistant && (
                  <IconButton onClick={() => speakMessage(message.content)}>
                    <Mic />
                  </IconButton>
                )}
              </ListItem>
            ))}
          </List>
          <div ref={messagesEndRef} />
        </Paper>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            label="Type your message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <IconButton onClick={handleVoiceInput} color={isListening ? 'error' : 'primary'}>
            {isListening ? <MicOff /> : <Mic />}
          </IconButton>
          <Button variant="contained" onClick={handleSendMessage}>
            Send
          </Button>
        </Box>
      </Box>
    </Container>
  )
}

export default Chat
