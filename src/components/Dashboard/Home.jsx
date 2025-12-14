import React from 'react'
import { Box, Grid, Card, CardContent, Typography } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import ListAltIcon from '@mui/icons-material/ListAlt'
import PeopleIcon from '@mui/icons-material/People'
import ArticleIcon from '@mui/icons-material/Article'

const Home = () => {
  const features = [
    {
      title: 'Redux Toolkit',
      description: 'Global state management for todos',
      icon: <ListAltIcon sx={{ fontSize: 40 }} />,
      color: '#1976d2',
    },
    {
      title: 'React Query',
      description: 'Efficient API data fetching and caching',
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: '#dc004e',
    },
    {
      title: 'Material UI',
      description: 'Professional UI components and layout',
      icon: <DashboardIcon sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
    },
    {
      title: 'Performance',
      description: 'Optimized with memoization and lazy loading',
      icon: <ArticleIcon sx={{ fontSize: 40 }} />,
      color: '#ed6c02',
    },
  ]

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome to React Advanced Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        This application demonstrates advanced React concepts including Redux
        Toolkit, React Query, Material UI, and performance optimization
        techniques.
      </Typography>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ color: feature.color, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Home

