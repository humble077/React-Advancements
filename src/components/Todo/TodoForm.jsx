import React, { useState, useCallback } from 'react'
import { Box, TextField, Button } from '@mui/material'

const TodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('')

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      if (input.trim()) {
        onAdd(input.trim())
        setInput('')
      }
    },
    [input, onAdd]
  )

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <TextField
        fullWidth
        label="Add Todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        variant="outlined"
        sx={{ mb: 2 }}
      />
      <Button type="submit" variant="contained" fullWidth>
        Add Todo
      </Button>
    </Box>
  )
}

export default TodoForm

