import './App.css'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Weather from './Weather';
function App() {
  const theme = createTheme({
    typography: {
      fontFamily: 'IBM',
    },
    palette: {
      primary: {
        main: '#0062ff', // IBM Blue
      },
    },
  });
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Weather />
      </ThemeProvider >
    </div>
  )
}

export default App
