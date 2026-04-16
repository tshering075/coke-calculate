import React from 'react';
import './App.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import CokeCalculator from './coke-kal';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e53935',
    },
    secondary: {
      main: '#fbc02d',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CokeCalculator 
        distributorName="Demo Distributor"
        distributorCode="DEMO001"
        schemes={[]}
        onPlaceOrder={(orderData, orderNumber, tableImage) => {
          console.log('Order placed:', { orderData, orderNumber, tableImage });
          // Handle order submission here
        }}
      />
    </ThemeProvider>
  );
}

export default App;
