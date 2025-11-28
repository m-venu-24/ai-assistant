import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Container, Typography, Box, TextField, Button, Card, CardContent, CardActions, Grid, Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Checkbox, Chip } from '@mui/material'

function Notes() {
  const [notes, setNotes] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredNotes, setFilteredNotes] = useState([])
  const [open, setOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [newNote, setNewNote] = useState({ title: '', content: '', isEncrypted: false, tags: [] })

  useEffect(() => {
    fetchNotes()
  }, [])

  useEffect(() => {
    if (searchQuery) {
      const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      setFilteredNotes(filtered)
    } else {
      setFilteredNotes(notes)
    }
  }, [notes, searchQuery])

  const fetchNotes = async () => {
    try {
      const response = await axios.get('/api/notes', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setNotes(response.data)
    } catch (err) {
      console.error('Failed to fetch notes')
    }
  }

  const handleSaveNote = async () => {
    try {
      if (editingNote) {
        await axios.patch(`/api/notes/${editingNote._id}`, newNote, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      } else {
        await axios.post('/api/notes', newNote, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        })
      }
      fetchNotes()
      handleClose()
    } catch (err) {
      console.error('Failed to save note')
    }
  }

  const handleDeleteNote = async (id) => {
    try {
      await axios.delete(`/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      fetchNotes()
    } catch (err) {
      console.error('Failed to delete note')
    }
  }

  const handleOpen = (note = null) => {
    if (note) {
      setEditingNote(note)
      setNewNote({ title: note.title, content: note.content, isEncrypted: note.isEncrypted, tags: note.tags })
    } else {
      setEditingNote(null)
      setNewNote({ title: '', content: '', isEncrypted: false, tags: [] })
    }
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setEditingNote(null)
    setNewNote({ title: '', content: '', isEncrypted: false, tags: [] })
  }

  const handleTagChange = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      setNewNote({ ...newNote, tags: [...newNote.tags, e.target.value.trim()] })
      e.target.value = ''
    }
  }

  const removeTag = (tagToRemove) => {
    setNewNote({ ...newNote, tags: newNote.tags.filter(tag => tag !== tagToRemove) })
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          My Notes
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
          <TextField
            fullWidth
            label="Search notes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="contained" onClick={() => handleOpen()}>
            Add Note
          </Button>
        </Box>
        <Grid container spacing={3}>
          {filteredNotes.map(note => (
            <Grid item xs={12} sm={6} md={4} key={note._id}>
              <Card>
                <CardContent>
                  <Typography variant="h5" component="div">
                    {note.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {note.content.length > 100 ? `${note.content.substring(0, 100)}...` : note.content}
                  </Typography>
                  {note.tags.length > 0 && (
                    <Box sx={{ mt: 1 }}>
                      {note.tags.map(tag => (
                        <Chip key={tag} label={tag} size="small" sx={{ mr: 0.5 }} />
                      ))}
                    </Box>
                  )}
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => handleOpen(note)}>Edit</Button>
                  <Button size="small" color="error" onClick={() => handleDeleteNote(note._id)}>Delete</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>{editingNote ? 'Edit Note' : 'Add New Note'}</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Title"
              fullWidth
              variant="outlined"
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            />
            <TextField
              margin="dense"
              label="Content"
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={newNote.isEncrypted}
                  onChange={(e) => setNewNote({ ...newNote, isEncrypted: e.target.checked })}
                />
              }
              label="Encrypt this note"
            />
            <TextField
              margin="dense"
              label="Tags (press Enter to add)"
              fullWidth
              variant="outlined"
              onKeyPress={handleTagChange}
            />
            <Box sx={{ mt: 1 }}>
              {newNote.tags.map(tag => (
                <Chip key={tag} label={tag} onDelete={() => removeTag(tag)} sx={{ mr: 0.5 }} />
              ))}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSaveNote}>{editingNote ? 'Update' : 'Save'}</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  )
}

export default Notes
