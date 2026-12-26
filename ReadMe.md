
# LocalMart – Local Marketplace with Inventory Management

## Project Overview
LocalMart is a MERN stack-based local marketplace application that allows customers to browse products, search by category, add products to their cart, and place orders online.

It also provides an Admin Dashboard to manage products, monitor inventory, view orders, and track order value.

## Features

### Customer Features
- Browse available products.
- Search products by name.
- Filter products by category.
- View product details.
- Add and remove products from cart.
- Update cart quantities.
- Place orders using customer details.
- Cash on Delivery checkout option.

### Admin Features
- View total products and orders.
- View total order value.
- Add new products.
- Edit existing products.
- Delete products.
- Monitor low-stock products.
- View recent orders.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- HTML and CSS

## Project Structure

MERN_Project/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── App.jsx
    │   └── App.css
    └── package.json

## How to Run

### Backend
1. Open the backend folder.
2. Install dependencies using npm install.
3. Configure MongoDB connection in .env.
4. Run:

   npx nodemon server.js

### Frontend
1. Open another terminal.
2. Navigate to frontend.
3. Run:

   npm install
   npm run dev

## Database
MongoDB database: localmart

## Future Enhancements
- Admin authentication and authorization.
- Online payment gateway integration.
- Order status management.
- Customer registration and login.
- Sales analytics and reporting.
