import React from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { EventLogProvider } from './context/EventContext';
import Dashboard from './pages/Dashboard';
import './styles/global.scss';

// Простая тема Material UI
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <EventLogProvider>
        <Dashboard />
      </EventLogProvider>
    </ThemeProvider>
  );
};

export default App;