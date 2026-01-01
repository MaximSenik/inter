import React from 'react';
import StockList from '../components/StockList';
import StockChart from '../components/StockChart';
import StrategyManager from '../components/StrategyManager';
import { Grid } from '@mui/material';

const Dashboard = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Trading Dashboard</h1>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <StockList />
        </Grid>
        <Grid item xs={12} md={6}>
          <StockChart symbol="AAPL" />
        </Grid>
        <Grid item xs={12}>
          <StrategyManager />
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
