import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Box, CircularProgress } from '@mui/material'
import Dashboard from './components/Dashboard/Dashboard'

const Home = lazy(() => import('./components/Dashboard/Home'))
const TodoList = lazy(() => import('./components/Todo/TodoList'))
const UsersList = lazy(() => import('./components/Users/UsersList'))
const PostsList = lazy(() => import('./components/Posts/PostsList'))

const LoadingFallback = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="400px"
  >
    <CircularProgress />
  </Box>
)

function App() {
  return (
    <BrowserRouter>
      <Dashboard>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/users" element={<UsersList />} />
            <Route path="/posts" element={<PostsList />} />
          </Routes>
        </Suspense>
      </Dashboard>
    </BrowserRouter>
  )
}

export default App

