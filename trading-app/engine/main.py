import pandas as pd
import numpy as np
import talib
import time
from telegram import Bot
import os
from dotenv import load_dotenv
from ib_insync import IB, Stock

load_dotenv()

POLL_INTERVAL = int(os.getenv('POLL_INTERVAL', 15))
TELEGRAM_BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN')
TELEGRAM_CHAT_ID = os.getenv('TELEGRAM_CHAT_ID')
IB_HOST = os.getenv('IB_HOST', '127.0.0.1')
IB_PORT = int(os.getenv('IB_PORT', 7497))
IB_CLIENT_ID = int(os.getenv('IB_CLIENT_ID', 1))

# Connect to IB
ib = IB()
ib.connect(IB_HOST, IB_PORT, clientId=IB_CLIENT_ID)

stock_list = ['AAPL', 'GOOGL']

def set_stock_list(new_list):
    global stock_list
    stock_list = new_list

def fetch_stock_data(symbol, mode='short'):
    try:
        contract = Stock(symbol, 'SMART', 'USD')
        duration = '1 Y' if mode == 'long' else '3 M'
        bar_size = '1 day' if mode == 'long' else '1 hour'
        bars = ib.reqHistoricalData(
            contract,
            endDateTime='',
            durationStr=duration,
            barSizeSetting=bar_size,
            whatToShow='TRADES',
            useRTH=True,
            formatDate=1
        )
        if bars:
            data = {
                'Close': [bar.close for bar in bars],
                'High': [bar.high for bar in bars],
                'Low': [bar.low for bar in bars]
            }
            return pd.DataFrame(data)
        else:
            return pd.DataFrame({'Close':[0], 'High':[0], 'Low':[0]})
    except Exception as e:
        print(f"Error fetching data for {symbol}: {e}")
        return pd.DataFrame({'Close':[0], 'High':[0], 'Low':[0]})

def calculate_indicators(data):
    data['EMA_20'] = talib.EMA(data['Close'], timeperiod=20)
    data['EMA_200'] = talib.EMA(data['Close'], timeperiod=200)
    data['RSI_14'] = talib.RSI(data['Close'], timeperiod=14)
    data['ATR_14'] = talib.ATR(data['High'], data['Low'], data['Close'], timeperiod=14)
    return data

def define_trading_conditions(data):
    data['Long_Entry'] = ((data['Close'] > data['EMA_200']) | (data['RSI_14'] > 55) | (data['ATR_14'] > 0.1))
    data['Long_Exit'] = ((data['Close'] < data['EMA_20']) | (data['RSI_14'] < 50) | (data['Close'] < (data['Close'].shift(1) - (data['ATR_14'] * 5))))
    return data

async def send_telegram_alert(message):
    try:
        bot = Bot(token=TELEGRAM_BOT_TOKEN)
        await bot.send_message(chat_id=TELEGRAM_CHAT_ID, text=message)
    except Exception as e:
        print(f"Telegram alert failed: {e}")

def trading_loop():
    import asyncio
    while True:
        for symbol in stock_list:
            data = fetch_stock_data(symbol)
            data = calculate_indicators(data)
            data = define_trading_conditions(data)
            latest_row = data.iloc[-1]
            if latest_row['Long_Entry']:
                asyncio.run(send_telegram_alert(f'Buy {symbol} at {latest_row["Close"]}'))
            elif latest_row['Long_Exit']:
                asyncio.run(send_telegram_alert(f'Sell {symbol} at {latest_row["Close"]}'))
        time.sleep(POLL_INTERVAL)

if __name__ == '__main__':
    trading_loop()