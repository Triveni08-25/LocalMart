
import React, { useEffect, useState } from "react";
import API from "../api/axios";

function CustomerDashboard({ user }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get("/orders/my-orders");
                setOrders(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to load order history."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN");
    };

    return (
        <div className="customer-dashboard">
            <h1>My Account</h1>

            <div className="customer-profile">
                <h2>Welcome, {user.name}!</h2>
                <p>Email: {user.email}</p>
                <p>Mobile: {user.mobile}</p>
            </div>

            <div className="customer-orders">
                <h2>My Order History</h2>

                {loading ? (
                    <p>Loading your orders...</p>
                ) : message ? (
                    <p className="auth-message">{message}</p>
                ) : orders.length === 0 ? (
                    <p>
                        You haven't placed any orders yet.
                        Your orders will appear here.
                    </p>
                ) : (
                    orders.map((order) => (
                        <div
                            className="customer-order-card"
                            key={order._id}
                        >
                            <div className="customer-order-heading">
                                <h3>
                                    Order #{order._id.slice(-8).toUpperCase()}
                                </h3>
                                <span className="order-status">
                                    {order.orderStatus}
                                </span>
                            </div>

                            <p>
                                Date: {formatDate(order.createdAt)}
                            </p>

                            <p>
                                Delivery Address: {order.deliveryAddress},
                                {" "}{order.city} - {order.pincode}
                            </p>

                            <h4>Products</h4>

                            {order.items.map((item, index) => (
                                <p key={index}>
                                    {item.name} × {item.quantity}
                                    {" — ₹"}
                                    {item.price * item.quantity}
                                </p>
                            ))}

                            <h3>
                                Total: ₹{order.totalAmount}
                            </h3>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default CustomerDashboard;
