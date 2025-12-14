import React, { memo } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useSelector, useDispatch } from 'react-redux'
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  resetTodos,
} from '../../store/slices/todoSlice'
import TodoForm from './TodoForm'

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  return (
    <ListItem
      secondaryAction={
        <IconButton edge="end" onClick={() => onDelete(todo.id)}>
          <DeleteIcon />
        </IconButton>
      }
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        inputProps={{ 'aria-label': 'toggle todo' }}
      />
      <ListItemText
        primary={todo.text}
        sx={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? 'text.secondary' : 'text.primary',
        }}
      />
    </ListItem>
  )
})

TodoItem.displayName = 'TodoItem'

const TodoList = () => {
  const todos = useSelector((state) => state.todos.items)
  const dispatch = useDispatch()

  const handleAddTodo = (text) => {
    dispatch(addTodo(text))
  }

  const handleToggleTodo = (id) => {
    dispatch(toggleTodo(id))
  }

  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id))
  }

  const handleReset = () => {
    dispatch(resetTodos())
  }

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Todo List (Redux Toolkit)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Manage your todos using Redux Toolkit for global state management
          </Typography>
          <TodoForm onAdd={handleAddTodo} />
          <Button
            variant="outlined"
            color="error"
            onClick={handleReset}
            sx={{ mt: 2 }}
            disabled={todos.length === 0}
          >
            Reset All Todos
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Todos ({todos.length})
          </Typography>
          {todos.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No todos yet. Add one above!
            </Typography>
          ) : (
            <List>
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default TodoList

