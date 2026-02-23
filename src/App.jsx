import { useState } from 'react';

import Header from './Header.jsx'
import Table from './Table.jsx'

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const API_KEY = import.meta.env.VITE_FINNHUB_KEY;

function App() {

  const [rows, setRows] = useState([]);

  async function getStockData(symbol) {
    try {
      const response = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`); 
      
      const data = await response.json();
      return {
        open: "$" + data.o.toFixed(2),
        high: "$" + data.h.toFixed(2),
        low: "$" + data.l.toFixed(2),
        current: "$" + data.c.toFixed(2),
        prevClose: "$" + data.pc.toFixed(2),
        time: new Date().toLocaleTimeString()
      }

    } catch (error) {
      console.error(`Error fetching stock data:`, error);
      return null;
    }
  }

  async function addRow(symbol) {
    
    const data = await getStockData(symbol);
    setRows(prevRows => [...prevRows, data]);
  }

  async function rowLoop(min, sec, symbol) {

    while (true) {
      addRow(symbol);
      await sleep ( (sec * 1000) + (min * 1000 * 60) );

    }

  }

  return(
    <div>
      <Header rowLoop={rowLoop}></Header>
      <Table rows={rows}></Table>
    </div>
  )
}

export default App
