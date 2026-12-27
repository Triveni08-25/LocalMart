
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
    const [orders, setOrders] = useState([]);
    const [analytics, setAnalytics] = useState({
        dailySales: [],
        monthlySales: [],
        bestSellingProducts: [],
        totalRevenue: 0
    });

    const [customers, setCustomers] = useState([]);
    const [totalCustomers, setTotalCustomers] = useState(0);

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const [productSearch, setProductSearch] = useState("");
    const [productCategory, setProductCategory] = useState("All");
    const [customerSearch, setCustomerSearch] = useState("");
    const [orderFilter, setOrderFilter] = useState("All");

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

    const statuses = [
        "Placed", "Confirmed", "Processing",
        "Shipped", "Delivered", "Cancelled"
    ];

    const money = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN")}`;

    // LOAD DATA
    const loadData = async () => {
        try {
            const results = await Promise.allSettled([
                API.get("/dashboard/summary"),
                API.get("/products"),
                API.get("/orders/all"),
                API.get("/dashboard/analytics"),
                API.get("/dashboard/customers")
            ]);

            if (results[0].status === "fulfilled")
                setDashboard(results[0].value.data);

            if (results[1].status === "fulfilled")
                setProducts(results[1].value.data);

            if (results[2].status === "fulfilled")
                setOrders(results[2].value.data);

            if (results[3].status === "fulfilled")
                setAnalytics(results[3].value.data);

            if (results[4].status === "fulfilled") {
                setCustomers(results[4].value.data.customers || []);
                setTotalCustomers(results[4].value.data.totalCustomers || 0);
            }

            const failed = results.some(
                result => result.status === "rejected"
            );

            setMessage(
                failed
                    ? "Some dashboard information could not be loaded."
                    : "Dashboard updated successfully!"
            );

        } catch (error) {
            setMessage("Unable to load dashboard.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // PRODUCT FORM
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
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
        if (!window.confirm("Are you sure you want to delete this product?"))
            return;

        try {
            await API.delete(`/products/${id}`);
            setMessage("Product deleted successfully!");
            await loadData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to delete product.");
        }
    };

    const updateOrderStatus = async (id, orderStatus) => {
        try {
            await API.put(`/orders/${id}/status`, { orderStatus });
            setMessage("Order status updated successfully!");
            await loadData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to update order.");
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    // FILTER PRODUCTS
    const categories = [
        "All",
        ...new Set(products.map(p => p.category).filter(Boolean))
    ];

    const filteredProducts = products.filter(product => {
        const search = productSearch.toLowerCase();

        const matchesSearch =
            product.name?.toLowerCase().includes(search) ||
            product.category?.toLowerCase().includes(search);

        const matchesCategory =
            productCategory === "All" ||
            product.category === productCategory;

        return matchesSearch && matchesCategory;
    });

    // FILTER CUSTOMERS
    const filteredCustomers = customers.filter(customer => {
        const search = customerSearch.toLowerCase();

        return (
            customer.name?.toLowerCase().includes(search) ||
            customer.email?.toLowerCase().includes(search) ||
            customer.mobile?.toLowerCase().includes(search)
        );
    });

    // FILTER ORDERS
    const filteredOrders = orders.filter(order =>
        orderFilter === "All" || order.orderStatus === orderFilter
    );

    // SALES CHART
    const SalesBars = ({ title, data }) => {
        const maxRevenue = Math.max(
            ...data.map(item => Number(item.revenue || 0)),
            1
        );

        return (
            <div className="analytics-chart">
                <h3>{title}</h3>

                {data.length === 0 ? (
                    <p>No sales data available yet.</p>
                ) : (
                    data.map((item, index) => (
                        <div className="sales-bar-item" key={index}>
                            <div className="sales-bar-label">
                                <span>{item._id}</span>
                                <strong>{money(item.revenue)}</strong>
                            </div>

                            <div className="sales-bar-background">
                                <div
                                    className="sales-bar-fill"
                                    style={{
                                        width: `${Math.max(
                                            2,
                                            Number(item.revenue || 0) /
                                            maxRevenue * 100
                                        )}%`
                                    }}
                                />
                            </div>

                            <small>{item.orders} orders</small>
                        </div>
                    ))
                )}
            </div>
        );
    };

    if (loading)
        return <h2>Loading Admin Dashboard...</h2>;

    return (
        <div className="admin-dashboard">

            {/* HEADER */}
            <div className="dashboard-heading">
                <div>
                    <h1>LocalMart Admin Dashboard</h1>
                    <p>Complete Business Management Dashboard</p>
                </div>

                <button className="dashboard-refresh" onClick={loadData}>
                    Refresh Dashboard
                </button>
            </div>

            {message && <p className="status-message">{message}</p>}

            {/* SUMMARY */}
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
                    <h1>{money(dashboard.totalSales)}</h1>
                </div>

                <div className="dashboard-card warning-card">
                    <h3>Low Stock Products</h3>
                    <h1>{dashboard.lowStockProducts.length}</h1>
                </div>
            </div>

            {/* ADD / EDIT PRODUCT */}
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

                    <input name="imageUrl" placeholder="Product Image URL"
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

            {/* PRODUCT MANAGEMENT */}
            <section className="dashboard-section">
                <h2>Manage Products ({filteredProducts.length})</h2>

                <div className="dashboard-filters">
                    <input
                        type="text"
                        placeholder="Search product name or category..."
                        value={productSearch}
                        onChange={e => setProductSearch(e.target.value)}
                    />

                    <select
                        value={productCategory}
                        onChange={e => setProductCategory(e.target.value)}
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <button onClick={() => {
                        setProductSearch("");
                        setProductCategory("All");
                    }}>
                        Clear
                    </button>
                </div>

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
                            {filteredProducts.map(product => (
                                <tr key={product._id}>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>{money(product.price)}</td>
                                    <td>{product.stockQuantity}</td>
                                    <td>
                                        <button onClick={() => editProduct(product)}>
                                            Edit
                                        </button>
                                        <button onClick={() => deleteProduct(product._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan="5">No matching products found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* LOW STOCK */}
            <section className="dashboard-section">
                <h2>Low Stock Alerts</h2>

                {dashboard.lowStockProducts.length === 0
                    ? <p>No low-stock products.</p>
                    : dashboard.lowStockProducts.map(product => (
                        <p key={product._id}>
                            ⚠️ {product.name} — Stock: {product.stockQuantity}
                        </p>
                    ))
                }
            </section>

            {/* ORDER MANAGEMENT */}
            <section className="dashboard-section">
                <h2>Order Management ({filteredOrders.length})</h2>

                <div className="dashboard-filters">
                    <select
                        value={orderFilter}
                        onChange={e => setOrderFilter(e.target.value)}
                    >
                        <option value="All">All Orders</option>
                        {statuses.map(status => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Mobile</th>
                                <th>City</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredOrders.map(order => (
                                <tr key={order._id}>
                                    <td>{order._id.slice(-6)}</td>
                                    <td>{order.customerName}</td>
                                    <td>{order.mobileNumber}</td>
                                    <td>{order.city}</td>
                                    <td>{money(order.totalAmount)}</td>
                                    <td>
                                        <select
                                            value={order.orderStatus}
                                            onChange={e => updateOrderStatus(
                                                order._id,
                                                e.target.value
                                            )}
                                        >
                                            {statuses.map(status => (
                                                <option key={status} value={status}>
                                                    {status}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}

                            {filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan="6">No matching orders found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* RECENT ORDERS */}
            <section className="dashboard-section">
                <h2>Recent Orders</h2>

                {dashboard.recentOrders.length === 0
                    ? <p>No recent orders.</p>
                    : dashboard.recentOrders.map(order => (
                        <p key={order._id}>
                            {order.customerName} — {money(order.totalAmount)}
                            — {order.orderStatus}
                        </p>
                    ))
                }
            </section>

            {/* SALES ANALYTICS */}
            <section className="dashboard-section">
                <h2>Sales Analytics</h2>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>Total Revenue</h3>
                        <h1>{money(analytics.totalRevenue)}</h1>
                    </div>

                    <div className="dashboard-card">
                        <h3>Total Orders</h3>
                        <h1>{dashboard.totalOrders}</h1>
                    </div>

                    <div className="dashboard-card">
                        <h3>Registered Customers</h3>
                        <h1>{totalCustomers}</h1>
                    </div>
                </div>

                <SalesBars
                    title="Daily Sales - Last 7 Days"
                    data={analytics.dailySales || []}
                />

                <SalesBars
                    title="Monthly Sales - Last 6 Months"
                    data={analytics.monthlySales || []}
                />

                <div className="analytics-chart">
                    <h3>Top 5 Best-Selling Products</h3>

                    <div className="dashboard-table-wrapper">
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Quantity Sold</th>
                                    <th>Revenue</th>
                                </tr>
                            </thead>

                            <tbody>
                                {(analytics.bestSellingProducts || []).map(
                                    (product, index) => (
                                        <tr key={index}>
                                            <td>{product._id}</td>
                                            <td>{product.totalQuantity}</td>
                                            <td>{money(product.totalRevenue)}</td>
                                        </tr>
                                    )
                                )}

                                {analytics.bestSellingProducts?.length === 0 && (
                                    <tr>
                                        <td colSpan="3">No sales data available.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* CUSTOMER MANAGEMENT */}
            <section className="dashboard-section">
                <h2>Customer Management ({filteredCustomers.length})</h2>

                <div className="dashboard-filters">
                    <input
                        type="text"
                        placeholder="Search customer name, email or mobile..."
                        value={customerSearch}
                        onChange={e => setCustomerSearch(e.target.value)}
                    />

                    <button onClick={() => setCustomerSearch("")}>
                        Clear
                    </button>
                </div>

                <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Total Orders</th>
                                <th>Total Spent</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map(customer => (
                                <tr key={customer._id}>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.mobile || "N/A"}</td>
                                    <td>{customer.orderCount}</td>
                                    <td>{money(customer.totalSpent)}</td>
                                </tr>
                            ))}

                            {filteredCustomers.length === 0 && (
                                <tr>
                                    <td colSpan="5">No matching customers found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    );
}

export default AdminDashboard;
