import React, { useState, useMemo, memo, useCallback } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TablePagination,
} from '@mui/material'
import { usePosts, useCreatePost } from '../../hooks/usePosts'

const PostRow = memo(({ post }) => {
  return (
    <TableRow>
      <TableCell>{post.id}</TableCell>
      <TableCell>{post.userId}</TableCell>
      <TableCell>{post.title}</TableCell>
      <TableCell>{post.body}</TableCell>
    </TableRow>
  )
})

PostRow.displayName = 'PostRow'

const PostsList = () => {
  const { data: posts, isLoading, error } = usePosts()
  const createPostMutation = useCreatePost()
  const [searchTerm, setSearchTerm] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [newPost, setNewPost] = useState({
    title: '',
    body: '',
    userId: 1,
  })

  const filteredPosts = useMemo(() => {
    if (!posts) return []
    if (!searchTerm) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [posts, searchTerm])

  const paginatedPosts = useMemo(() => {
    const startIndex = page * rowsPerPage
    return filteredPosts.slice(startIndex, startIndex + rowsPerPage)
  }, [filteredPosts, page, rowsPerPage])

  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage)
  }, [])

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }, [])

  const handleOpenDialog = useCallback(() => {
    setOpenDialog(true)
  }, [])

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false)
    setNewPost({ title: '', body: '', userId: 1 })
  }, [])

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      createPostMutation.mutate(newPost, {
        onSuccess: () => {
          handleCloseDialog()
        },
      })
    },
    [newPost, createPostMutation, handleCloseDialog]
  )

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" p={4}>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Error loading posts: {error.message}
      </Alert>
    )
  }

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Posts List (React Query with Mutations)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Fetching posts and creating new posts using React Query mutations
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField
              fullWidth
              label="Search Posts"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button
              variant="contained"
              onClick={handleOpenDialog}
              sx={{ minWidth: 150 }}
            >
              Add New Post
            </Button>
          </Box>
          {createPostMutation.isError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Error creating post: {createPostMutation.error.message}
            </Alert>
          )}
          {createPostMutation.isSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Post created successfully!
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Posts ({filteredPosts.length})
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>User ID</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Body</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedPosts.map((post) => (
                  <PostRow key={post.id} post={post} />
                ))}
              </TableBody>
            </Table>
            <TablePagination
              component="div"
              count={filteredPosts.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>Create New Post</DialogTitle>
          <DialogContent>
            <FormControl fullWidth sx={{ mb: 2, mt: 2 }}>
              <InputLabel>User ID</InputLabel>
              <Select
                value={newPost.userId}
                label="User ID"
                onChange={(e) =>
                  setNewPost({ ...newPost, userId: e.target.value })
                }
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
                  <MenuItem key={id} value={id}>
                    {id}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Title"
              value={newPost.title}
              onChange={(e) =>
                setNewPost({ ...newPost, title: e.target.value })
              }
              required
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Body"
              value={newPost.body}
              onChange={(e) =>
                setNewPost({ ...newPost, body: e.target.value })
              }
              required
              multiline
              rows={4}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={createPostMutation.isPending}
            >
              {createPostMutation.isPending ? 'Creating...' : 'Create Post'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  )
}

export default PostsList

