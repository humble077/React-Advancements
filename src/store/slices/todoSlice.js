import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
      }
      state.items.push(newTodo)
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const todo = state.items.find((item) => item.id === id)
      if (todo) {
        todo.text = text
      }
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    resetTodos: (state) => {
      state.items = []
    },
  },
})

export const { addTodo, updateTodo, toggleTodo, deleteTodo, resetTodos } =
  todoSlice.actions

export default todoSlice.reducer

