# Food Delivery App

![Food Delivery App Hero](./hero.png)

![Food Delivery App Screens](./screens.png)

A full-stack food delivery order tracking app built with Node.js + MySQL (backend) and React Native / Expo (frontend).

---

## Prerequisites

- Node.js (v16+)
- MySQL running locally
- Expo Go app installed on your phone
- Both your phone and computer on the **same WiFi network**

---

## Step 1 — Configure the Database

Open `backend/.env` and update your MySQL credentials:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password   ← change this
DB_NAME=food_delivery_dbs
```

---

## Step 2 — Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
🚀 Server running on port 5000
Database initialized successfully
Sample data inserted successfully
```

---

## Step 3 — Find Your Local IP

**Windows:**
```bash
ipconfig
# Look for IPv4 Address e.g. 192.168.1.42
```

**Mac / Linux:**
```bash
ifconfig | grep "inet "
# Look for 192.168.x.x
```

---

## Step 4 — Configure the Mobile App

Open `mobile-app/app.json` and add your IP:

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

Replace `192.168.1.42` with your actual IP.

---

## Step 5 — Start the Mobile App

```bash
cd mobile-app
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone.

---

## Project Structure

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

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/orders | Get all orders |
| GET | /api/orders/:orderId | Get order by ID |
| GET | /api/orders/status/:status | Get orders by status |
| PUT | /api/orders/:orderId/status | Update order status |
