
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const Order = require("../models/order");
const User = require("../models/User");

const protect = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/authMiddleware");

// ADMIN DASHBOARD SUMMARY
router.get("/summary", protect, adminOnly, async (req, res) => {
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

        const totalSales = salesResult[0]?.totalSales || 0;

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


// SALES ANALYTICS
router.get("/analytics", protect, adminOnly, async (req, res) => {
    try {
        const dailySales = await Order.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt"
                        }
                    },
                    revenue: { $sum: "$totalAmount" },
                    orders: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const monthlySales = await Order.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m",
                            date: "$createdAt"
                        }
                    },
                    revenue: { $sum: "$totalAmount" },
                    orders: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const bestSellingProducts = await Order.aggregate([
            { $unwind: "$items" },
            {
                $group: {
                    _id: "$items.name",
                    totalQuantity: { $sum: "$items.quantity" },
                    totalRevenue: {
                        $sum: {
                            $multiply: [
                                "$items.price",
                                "$items.quantity"
                            ]
                        }
                    }
                }
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 5 }
        ]);

        const totalRevenue = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$totalAmount" }
                }
            }
        ]);

        res.status(200).json({
            dailySales,
            monthlySales,
            bestSellingProducts,
            totalRevenue: totalRevenue[0]?.total || 0
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to load sales analytics.",
            error: error.message
        });
    }
});


// CUSTOMER MANAGEMENT
router.get("/customers", protect, adminOnly, async (req, res) => {
    try {
        const customers = await User.find({
            email: {
                $ne: "thriveni1210@gmail.com"
            }
        }).select("-password").sort({ createdAt: -1 });

        const customerOrders = await Order.aggregate([
            {
                $match: {
                    userId: { $ne: null }
                }
            },
            {
                $group: {
                    _id: "$userId",
                    orderCount: { $sum: 1 },
                    totalSpent: { $sum: "$totalAmount" }
                }
            }
        ]);

        const orderMap = new Map(
            customerOrders.map(order => [
                order._id.toString(),
                {
                    orderCount: order.orderCount,
                    totalSpent: order.totalSpent
                }
            ])
        );

        const customerList = customers.map(customer => {
            const orderInfo = orderMap.get(customer._id.toString()) || {
                orderCount: 0,
                totalSpent: 0
            };

            return {
                _id: customer._id,
                name: customer.name,
                email: customer.email,
                mobile: customer.mobile,
                orderCount: orderInfo.orderCount,
                totalSpent: orderInfo.totalSpent,
                createdAt: customer.createdAt
            };
        });

        res.status(200).json({
            totalCustomers: customerList.length,
            customers: customerList
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to load customer information.",
            error: error.message
        });
    }
});

module.exports = router;
