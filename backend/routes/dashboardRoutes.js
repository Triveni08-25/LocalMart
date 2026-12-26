
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const Order = require("../models/order");

// Dashboard summary
router.get("/summary", async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const salesResult = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: "$totalAmount" }
                }
            }
        ]);

        const totalSales =
            salesResult.length > 0
                ? salesResult[0].totalSales
                : 0;

        const lowStockProducts = await Product.find({
            stockQuantity: { $lte: 10 }
        }).sort({ stockQuantity: 1 });

        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            totalProducts,
            totalOrders,
            totalSales,
            lowStockProducts,
            recentOrders
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to load dashboard information.",
            error: error.message
        });
    }
});

module.exports = router;
