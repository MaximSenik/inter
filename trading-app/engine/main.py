import pandas as pd
import numpy as np
import talib
import requests
import time
from telegram import Bot

# Configuration
POLL_INTERVAL = 15  # seconds
TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN'
TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID'

# Simulated stock data fetch function
def fetch_stock_data(symbol):
    # Placeholder for fetching data from an API or simulating data
    # For now, return dummy data
    data = {
        'Close': np.random.normal(100, 10, 100),
        'High': np.random.normal(105, 10, 100),
        'Low': np.random.normal(95, 10, 100)
    }
    return pd.DataFrame(data)

# Calculate technical indicators
def calculate_indicators(data):
    data['EMA_20'] = talib.EMA(data['Close'], timeperiod=20)
    data['EMA_200'] = talib.EMA(data['Close'], timeperiod=200)
    data['RSI_14'] = talib.RSI(data['Close'], timeperiod=14)
    data['ATR_14'] = talib.ATR(data['High'], data['Low'], data['Close'], timeperiod=14)
    return data

# Define trading conditions
def define_trading_conditions(data):
    data['Long_Entry'] = ((data['Close'] > data['EMA_200']) | (data['RSI_14'] > 55) | (data['ATR_14'] > 0.1))
    data['Long_Exit'] = ((data['Close'] < data['EMA_20']) | (data['RSI_14'] < 50) | (data['Close'] < (data['Close'].shift(1) - (data['ATR_14'] * 5))))
    return data

# Send Telegram alert
async def send_telegram_alert(message):
    bot = Bot(token=TELEGRAM_BOT_TOKEN)
    await bot.send_message(chat_id=TELEGRAM_CHAT_ID, text=message)

# Main trading loop
def trading_loop(stock_list):
    while True:
        for symbol in stock_list:
            data = fetch_stock_data(symbol)
            data = calculate_indicators(data)
            data = define_trading_conditions(data)
            
            # Check for entry/exit signals (simplified logic)
            latest_row = data.iloc[-1]
            if latest_row['Long_Entry']:
                print(f'Buy signal for {symbol}')
                # await send_telegram_alert(f'Buy signal for {symbol} at {latest_row["Close"]}')
            elif latest_row['Long_Exit']:
                print(f'Sell signal for {symbol}')
                # await send_telegram_alert(f'Sell signal for {symbol} at {latest_row["Close"]}')
        time.sleep(POLL_INTERVAL)

if __name__ == '__main__':
    stock_list = ['AAPL', 'GOOGL']  # Example list
    trading_loop(stock_list)
