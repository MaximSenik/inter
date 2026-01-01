import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import axios from 'axios';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const StockChart = ({ symbol }) => {
  const [chartData, setChartData] = useState({ datasets: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/api/stocks/data/${symbol}`);
        const data = response.data.data;
        setChartData({
          labels: data.map(d => d.date),
          datasets: [
            {
              label: 'Close Price',
              data: data.map(d => d.close),
              borderColor: 'rgb(53, 162, 235)',
              backgroundColor: 'rgba(53, 162, 235, 0.5)',
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching chart data:', error);
      }
    };
    if (symbol) fetchData();
  }, [symbol]);

  return (
    <div>
      <h2>{symbol} Price Chart</h2>
      <Line options={{ responsive: true }} data={chartData} />
    </div>
  );
};

export default StockChart;
