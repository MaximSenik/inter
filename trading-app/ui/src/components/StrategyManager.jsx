import React, { useState, useEffect } from 'react';
import { TextField, Button, List, ListItem, ListItemText } from '@mui/material';
import axios from 'axios';

const StrategyManager = () => {
  const [strategies, setStrategies] = useState([]);
  const [newStrategy, setNewStrategy] = useState({ name: '', parameters: '' });

  useEffect(() => {
    const fetchStrategies = async () => {
      try {
        const response = await axios.get('/api/strategies/list');
        setStrategies(response.data.strategies);
      } catch (error) {
        console.error('Error fetching strategies:', error);
      }
    };
    fetchStrategies();
  }, []);

  const handleCreateStrategy = async () => {
    try {
      await axios.post('/api/strategies/create', newStrategy);
      setStrategies([...strategies, newStrategy]);
      setNewStrategy({ name: '', parameters: '' });
    } catch (error) {
      console.error('Error creating strategy:', error);
    }
  };

  return (
    <div>
      <h2>Trading Strategies</h2>
      <TextField
        label="Strategy Name"
        value={newStrategy.name}
        onChange={(e) => setNewStrategy({ ...newStrategy, name: e.target.value })}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Parameters (JSON)"
        value={newStrategy.parameters}
        onChange={(e) => setNewStrategy({ ...newStrategy, parameters: e.target.value })}
        fullWidth
        margin="normal"
        multiline
      />
      <Button variant="contained" onClick={handleCreateStrategy}>
        Create Strategy
      </Button>
      <List>
        {strategies.map((strategy, index) => (
          <ListItem key={index}>
            <ListItemText primary={strategy.name} secondary={strategy.parameters} />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default StrategyManager;
