import React from 'react'
import { useSelector } from 'react-redux'
import { ThemeProvider, createTheme } from '@mui/material'

const ThemeWrapper = ({ children }) => {
  const themeMode = useSelector((state) => state.theme.mode)

  const theme = createTheme({
    palette: {
      mode: themeMode,
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  })

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

export default ThemeWrapper

