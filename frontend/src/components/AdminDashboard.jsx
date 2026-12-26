
import React, { useEffect, useState } from "react";
import API from "../api/axios";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalSales: 0,
        lowStockProducts: [],
        recentOrders: []
    });

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const emptyForm = {
        name: "",
        description: "",
        price: "",
        category: "",
        stockQuantity: "",
        imageUrl: ""
    };

    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const loadData = async () => {
        try {
            const [dashboardRes, productsRes] = await Promise.all([
                API.get("/dashboard/summary"),
                API.get("/products")
            ]);

            setDashboard(dashboardRes.data);
            setProducts(productsRes.data);
            setMessage("");
        } catch (error) {
            setMessage("Unable to load dashboard data. Check backend connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const saveProduct = async (e) => {
        e.preventDefault();

        try {
            const productData = {
                ...form,
                price: Number(form.price),
                stockQuantity: Number(form.stockQuantity)
            };

            if (editingId) {
                await API.put(`/products/${editingId}`, productData);
                setMessage("Product updated successfully!");
            } else {
                await API.post("/products", productData);
                setMessage("Product added successfully!");
            }

            setForm(emptyForm);
            setEditingId(null);
            await loadData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to save product.");
        }
    };

    const editProduct = (product) => {
        setEditingId(product._id);
        setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            stockQuantity: product.stockQuantity,
            imageUrl: product.imageUrl || ""
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteProduct = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await API.delete(`/products/${id}`);
            setMessage("Product deleted successfully!");
            await loadData();
        } catch (error) {
            setMessage("Unable to delete product.");
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    if (loading) return <h2>Loading Admin Dashboard...</h2>;

    return (
        <div className="admin-dashboard">

            <div className="dashboard-heading">
                <div>
                    <h1>LocalMart Admin Dashboard</h1>
                    <p>Inventory and Order Management</p>
                </div>
                <button className="dashboard-refresh" onClick={loadData}>
                    Refresh Dashboard
                </button>
            </div>

            {message && <p className="status-message">{message}</p>}

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total Products</h3>
                    <h1>{dashboard.totalProducts}</h1>
                </div>

                <div className="dashboard-card">
                    <h3>Total Orders</h3>
                    <h1>{dashboard.totalOrders}</h1>
                </div>

                <div className="dashboard-card">
                    <h3>Total Order Value</h3>
                    <h1>₹{Number(dashboard.totalSales).toLocaleString("en-IN")}</h1>
                </div>

                <div className="dashboard-card warning-card">
                    <h3>Low Stock Products</h3>
                    <h1>{dashboard.lowStockProducts.length}</h1>
                </div>
            </div>

            <section className="dashboard-section">
                <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

                <form className="admin-product-form" onSubmit={saveProduct}>
                    <input name="name" placeholder="Product Name"
                        value={form.name} onChange={handleChange} required />

                    <textarea name="description" placeholder="Product Description"
                        value={form.description} onChange={handleChange} required />

                    <input name="price" type="number" min="0" step="0.01"
                        placeholder="Price" value={form.price}
                        onChange={handleChange} required />

                    <input name="category" placeholder="Category"
                        value={form.category} onChange={handleChange} required />

                    <input name="stockQuantity" type="number" min="0"
                        placeholder="Stock Quantity" value={form.stockQuantity}
                        onChange={handleChange} required />

                    <input name="imageUrl" placeholder="Product Image URL (optional)"
                        value={form.imageUrl} onChange={handleChange} />

                    <button type="submit" className="dashboard-refresh">
                        {editingId ? "Update Product" : "Add Product"}
                    </button>

                    {editingId && (
                        <button type="button" className="cancel-button"
                            onClick={cancelEdit}>
                            Cancel Edit
                        </button>
                    )}
                </form>
            </section>

            <section className="dashboard-section">
                <h2>Manage Products</h2>

                <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product._id}>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>₹{product.price}</td>
                                    <td>{product.stockQuantity}</td>
                                    <td>
                                        <button onClick={() => editProduct(product)}>
                                            Edit
                                        </button>{" "}
                                        <button onClick={() => deleteProduct(product._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="dashboard-section">
                <h2>Low Stock Alerts</h2>

                {dashboard.lowStockProducts.length === 0 ? (
                    <p>No low-stock products.</p>
                ) : (
                    dashboard.lowStockProducts.map((product) => (
                        <p key={product._id}>
                            ⚠️ {product.name} — Stock: {product.stockQuantity}
                        </p>
                    ))
                )}
            </section>

            <section className="dashboard-section">
                <h2>Recent Orders</h2>

                {dashboard.recentOrders.length === 0 ? (
                    <p>No orders available.</p>
                ) : (
                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Mobile</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dashboard.recentOrders.map((order) => (
                                    <tr key={order._id}>
                                        <td>{order.customerName}</td>
                                        <td>{order.mobileNumber}</td>
                                        <td>₹{order.totalAmount}</td>
                                        <td>{order.orderStatus}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

        </div>
    );
}

export default AdminDashboard;
