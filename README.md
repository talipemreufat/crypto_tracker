# 🚀 Real-Time Crypto Price Tracker (TypeScript + Node.js)

A powerful, real-time cryptocurrency price tracking application built with **TypeScript**, **Node.js**, and the **Binance API**.  
Runs directly in the terminal and supports **multiple coins**, **live updates**, **price change detection**, and **ASCII-based price charts**.

---

## ✨ Features

### 🔹 Real-Time Price Tracking  
- Automatically updates every **5 seconds**  
- Stable and accurate data from the **Binance API**

### 🔹 Multi-Coin Support  
You can enter multiple coins (e.g., `btc, eth, sol`) and the application will display all prices in a clean, formatted table.

### 🔹 Price Change Detection  
- **Green** → price increased  
- **Red** → price decreased  
- Instant change detection on each update cycle

### 🔹 ASCII Price Charts  
Each coin generates a small terminal chart that visualizes the **last 10 price points** in a simple bar format.

---

## 🛠️ Technologies Used  
- **Node.js**  
- **TypeScript**  
- **Axios** (API requests)  
- **Inquirer** (CLI input)  
- **Chalk** (colored output)  
- **Binance REST API**

---

## 📦 Installation

```sh
git clone https://github.com/talipemreufat/crypto_tracker.git
cd crypto_tracker
npm install
