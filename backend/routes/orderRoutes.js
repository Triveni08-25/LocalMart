const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/order");
const Product = require("../models/product");

// Place a new order
router.post("/", async (req, res) => {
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
        // Restore stock if the order could not be completed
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

// Get all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
});

module.exports = router;