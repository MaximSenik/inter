import unittest
import pandas as pd
import numpy as np
import talib
from main import fetch_stock_data, calculate_indicators, define_trading_conditions

class TestTradingEngine(unittest.TestCase):
    def setUp(self):
        # Setup test data
        self.test_data = pd.DataFrame({
            'Close': np.random.normal(100, 10, 200),
            'High': np.random.normal(105, 10, 200),
            'Low': np.random.normal(95, 10, 200)
        })

    def test_fetch_stock_data(self):
        # Test fetching stock data (simulated)
        data = fetch_stock_data('AAPL')
        self.assertIsInstance(data, pd.DataFrame)
        self.assertTrue('Close' in data.columns)
        self.assertTrue('High' in data.columns)
        self.assertTrue('Low' in data.columns)

    def test_calculate_indicators(self):
        # Test calculation of technical indicators
        data = calculate_indicators(self.test_data.copy())
        self.assertTrue('EMA_20' in data.columns)
        self.assertTrue('EMA_200' in data.columns)
        self.assertTrue('RSI_14' in data.columns)
        self.assertTrue('ATR_14' in data.columns)
        self.assertFalse(data['EMA_20'].isna().all())
        self.assertFalse(data['EMA_200'].isna().all())
        self.assertFalse(data['RSI_14'].isna().all())
        self.assertFalse(data['ATR_14'].isna().all())

    def test_define_trading_conditions(self):
        # Test defining trading conditions
        data = calculate_indicators(self.test_data.copy())
        data = define_trading_conditions(data)
        self.assertTrue('Long_Entry' in data.columns)
        self.assertTrue('Long_Exit' in data.columns)
        self.assertTrue(data['Long_Entry'].dtype == bool)
        self.assertTrue(data['Long_Exit'].dtype == bool)

if __name__ == '__main__':
    unittest.main()
