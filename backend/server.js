
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const connectDB = require("./config/db");
// const productRoutes = require("./routes/productRoutes");
// const orderRoutes = require("./routes/orderRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes);

// app.get("/", (req, res) => {
//     res.send("Welcome to LocalMart Backend!");
// });

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//     await connectDB();

//     app.listen(PORT, () => {
//         console.log(`Server running on port ${PORT}`);
//     });
// };

// startServer();

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to LocalMart Backend!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();