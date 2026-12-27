
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Order = require("../models/order");
const Product = require("../models/Product");

const protect = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/authMiddleware");

// PLACE ORDER - CUSTOMER LOGIN REQUIRED
router.post("/", protect, async (req, res) => {
    const {
        customerName,
        mobileNumber,
        deliveryAddress,
        city,
        pincode,
        items
    } = req.body;

    if (
        !customerName ||
        !mobileNumber ||
        !deliveryAddress ||
        !city ||
        !pincode ||
        !Array.isArray(items) ||
        items.length === 0
    ) {
        return res.status(400).json({
            message: "Please provide all customer details and cart items."
        });
    }

    if (!/^[6-9][0-9]{9}$/.test(mobileNumber)) {
        return res.status(400).json({
            message: "Enter a valid mobile number."
        });
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
        return res.status(400).json({
            message: "Enter a valid pincode."
        });
    }

    for (const item of items) {
        if (
            !mongoose.Types.ObjectId.isValid(item.productId) ||
            !Number.isInteger(Number(item.quantity)) ||
            Number(item.quantity) <= 0
        ) {
            return res.status(400).json({
                message: "Invalid product or quantity."
            });
        }
    }

    const updatedProducts = [];

    try {
        const orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            const quantity = Number(item.quantity);

            const product = await Product.findOneAndUpdate(
                {
                    _id: item.productId,
                    stockQuantity: { $gte: quantity }
                },
                {
                    $inc: { stockQuantity: -quantity }
                },
                { new: true }
            );

            if (!product) {
                throw new Error(
                    "A product is unavailable or does not have enough stock."
                );
            }

            updatedProducts.push({
                productId: product._id,
                quantity
            });

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity
            });

            totalAmount += product.price * quantity;
        }

        const order = await Order.create({
            userId: req.user._id,
            customerName,
            mobileNumber,
            deliveryAddress,
            city,
            pincode,
            items: orderItems,
            totalAmount
        });

        return res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {
        for (const item of updatedProducts) {
            await Product.updateOne(
                { _id: item.productId },
                { $inc: { stockQuantity: item.quantity } }
            );
        }

        return res.status(400).json({
            message: error.message || "Unable to place order."
        });
    }
});

// CUSTOMER: VIEW OWN ORDERS
router.get("/my-orders", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json(orders);

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch your orders."
        });
    }
});

// ADMIN: VIEW ALL ORDERS
router.get("/all", protect, adminOnly, async (req, res) => {
    try {
        const orders = await Order.find()
            .sort({ createdAt: -1 });

        return res.status(200).json(orders);

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch all orders."
        });
    }
});

// ADMIN: UPDATE ORDER STATUS
router.put("/:id/status", protect, adminOnly, async (req, res) => {
    try {
        const { orderStatus } = req.body;

        const allowedStatuses = [
            "Placed",
            "Confirmed",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                message: "Invalid order status."
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid order ID."
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        return res.status(200).json({
            message: "Order status updated successfully!",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to update order status.",
            error: error.message
        });
    }
});

// CUSTOMER: VIEW OWN ORDERS AT ROOT ENDPOINT
router.get("/", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json(orders);

    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
});

module.exports = router;
