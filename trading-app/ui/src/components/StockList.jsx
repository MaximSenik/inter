import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Button } from '@mui/material';
import axios from 'axios';

const StockList = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    // Fetch stock list from API
    const fetchStocks = async () => {
      try {
        const response = await axios.get('/api/stocks/list');
        setStocks(response.data.stocks);
      } catch (error) {
        console.error('Error fetching stocks:', error);
      }
    };
    fetchStocks();
  }, []);

  const handleAddStock = async (symbol, name) => {
    try {
      await axios.post('/api/stocks/add', { symbol, name });
      setStocks([...stocks, { symbol, name }]);
    } catch (error) {
      console.error('Error adding stock:', error);
    }
  };

  return (
    <div>
      <h2>Stock List</h2>
      <List>
        {stocks.map((stock, index) => (
          <ListItem key={index}>
            <ListItemText primary={stock.symbol} secondary={stock.name} />
            <Button variant="contained" color="error" onClick={() => axios.delete(`/api/stocks/${stock.id}`)}>
              Remove
            </Button>
          </ListItem>
        ))}
      </List>
      <Button variant="contained" onClick={() => handleAddStock('AAPL', 'Apple Inc.')}>
        Add Stock (Example)
      </Button>
    </div>
  );
};

export default StockList;
