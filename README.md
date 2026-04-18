# 🍔 Food Delivery App

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white)

![Food Delivery App Hero](./hero.png)
![Food Delivery App Screens](./screens.png)

A highly polished, full-stack food delivery and order tracking application. Built with a scalable backend using **Node.js** and **MySQL**, alongside a sleek cross-platform mobile frontend powered by **React Native** and **Expo**.

---

## 🏗 System Architecture

The application adopts a standard three-tier architecture ensuring separation of concerns, scalability, and ease of maintenance:

```mermaid
graph TD
    Client[📱 Mobile App - React Native / Expo]
    API[\🔌 RESTful API - Node.js / Express/]
    DB[(🗄️ MySQL Database)]

    Client <-->|HTTP Requests / JSON Responses | API
    API <-->|SQL Queries / Result Sets| DB

    classDef default fill:#f9f9f9,stroke:#333,stroke-width:2px,color:#333;
    classDef client fill:#e1f5fe,stroke:#03a9f4,color:#000;
    classDef api fill:#e8f5e9,stroke:#4caf50,color:#000;
    classDef db fill:#fff3e0,stroke:#ff9800,color:#000;

    class Client client;
    class API api;
    class DB db;
```

---

## 📋 Prerequisites

- **Node.js** (v16+)
- **MySQL** running locally
- **Expo Go** application installed on your device
- Both your phone and development machine must be on the **same WiFi network**

---

## 🚀 Getting Started

### Step 1 — Configure the Database

Open `backend/.env` and update your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password   ← change this
DB_NAME=food_delivery_dbs
```

---

### Step 2 — Start the Backend Server

```bash
cd backend
npm install
npm start
```

**Expected Output:**
```
🚀 Server running on port 5000
Database initialized successfully
Sample data inserted successfully
```

---

### Step 3 — Find Your Local IP Address

**Windows:**
```bash
ipconfig
# Look for IPv4 Address e.g., 192.168.1.42
```

**Mac / Linux:**
```bash
ifconfig | grep "inet "
# Look for 192.168.x.x
```

---

### Step 4 — Configure the Mobile App

Open `mobile-app/app.json` and append your local IP address:

```json
{
  "expo": {
    "name": "food-delivery-mobile",
    "slug": "food-delivery-mobile",
    "version": "1.0.0",
    "extra": {
      "apiBaseUrl": "http://192.168.1.42:5000/api"
    }
  }
}
```
*Note: Replace `192.168.1.42` with your actual network IP.*

---

### Step 5 — Launch the Mobile App

```bash
cd mobile-app
npm install
npx expo start
```

Scan the corresponding QR code using the **Expo Go** app on your phone.

---

## 📁 Project Structure

```
Food Delivery App/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── src/
│       ├── config/database.js
│       ├── controllers/orderController.js
│       ├── models/orderModel.js
│       └── routes/orderRoutes.js
│
└── mobile-app/
    ├── app.js
    ├── package.json
    └── src/
        ├── theme.js
        ├── components/OrderCard.js
        ├── navigation/AppNavigator.js
        ├── screens/
        │   ├── OrderHistoryScreen.js
        │   └── OrderDetailsScreen.js
        └── services/api.js
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/orders` | Retrieves a list of all orders |
| **GET** | `/api/orders/:orderId` | Retrieves specific order details by ID |
| **GET** | `/api/orders/status/:status` | Filters orders by their current status |
| **PUT** | `/api/orders/:orderId/status` | Updates the status of an active order |
