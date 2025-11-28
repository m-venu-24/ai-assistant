import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Container, Typography, Box, TextField, Button, FormControlLabel, Switch, Alert } from '@mui/material'

function Profile() {
  const [user, setUser] = useState(null)
  const [preferences, setPreferences] = useState({ voiceInput: false, voiceOutput: false })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        setUser(response.data)
        setPreferences(response.data.preferences)
      } catch (err) {
        console.error('Failed to fetch user')
      }
    }
    fetchUser()
  }, [])

  const handleSavePreferences = async () => {
    try {
      await axios.patch('/api/auth/me', { preferences }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setMessage('Preferences saved successfully!')
    } catch (err) {
      setMessage('Failed to save preferences.')
    }
  }

  if (!user) return <div>Loading...</div>

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Profile
        </Typography>
        <Typography variant="h6" gutterBottom>
          Username: {user.username}
        </Typography>
        <Typography variant="h6" gutterBottom>
          Email: {user.email}
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
          Preferences
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={preferences.voiceInput}
              onChange={(e) => setPreferences({ ...preferences, voiceInput: e.target.checked })}
            />
          }
          label="Enable Voice Input"
        />
        <FormControlLabel
          control={
            <Switch
              checked={preferences.voiceOutput}
              onChange={(e) => setPreferences({ ...preferences, voiceOutput: e.target.checked })}
            />
          }
          label="Enable Voice Output"
        />
        <Button variant="contained" onClick={handleSavePreferences} sx={{ mt: 2 }}>
          Save Preferences
        </Button>
        {message && <Alert severity={message.includes('successfully') ? 'success' : 'error'} sx={{ mt: 2 }}>{message}</Alert>}
      </Box>
    </Container>
  )
}

export default Profile
