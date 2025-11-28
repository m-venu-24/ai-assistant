import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Container, Typography, Box, Button, Card, CardContent, CardActions, Grid } from '@mui/material'

function Dashboard() {
  const [user, setUser] = useState(null)
  const [suggestions, setSuggestions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        setUser(response.data)
      } catch (err) {
        navigate('/login')
      }
    }
    const fetchSuggestions = async () => {
      try {
        const response = await axios.get('/api/messages/suggestions', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
        setSuggestions(response.data)
      } catch (err) {
        console.error('Failed to fetch suggestions')
      }
    }
    fetchUser()
    fetchSuggestions()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  if (!user) return <div>Loading...</div>

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome, {user.username}!
        </Typography>
        <Typography variant="body1" gutterBottom>
          Your AI Voice Assistant Dashboard
        </Typography>
        <Button variant="outlined" onClick={handleLogout} sx={{ mt: 2, mb: 4 }}>
          Logout
        </Button>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Chat with AI
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Interact with your personal assistant
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/chat')}>Start Chat</Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Notes
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage your personal notes
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/notes')}>View Notes</Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Profile
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Update your preferences
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/profile')}>Edit Profile</Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
        {suggestions.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Suggestions
            </Typography>
            <ul>
              {suggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </Box>
        )}
      </Box>
    </Container>
  )
}

export default Dashboard
