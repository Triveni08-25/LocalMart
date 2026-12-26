
// import React, { useEffect, useState } from "react";
// import API from "../api/axios";

// // Individual image for every product
// const productImages = {
//     "Premium Rice": "premium-rice.jpg",
//     "Fresh Apples": "fresh-apples.jpg",
//     "Fresh Bananas": "fresh-bananas.jpg",
//     "Fresh Tomatoes": "fresh-tomatoes.jpg",
//     "Fresh Milk": "fresh-milk.jpg",
//     "Fresh Potatoes": "fresh-potatoes.jpg",
//     "Fresh Onions": "fresh-onions.jpg",
//     "Fresh Carrots": "fresh-carrots.jpg",
//     "Fresh Brinjal": "fresh-brinjal.jpg",
//     "Fresh Cauliflower": "fresh-cauliflower.jpg",
//     "Fresh Spinach": "fresh-spinach.jpg",
//     "Fresh Cucumber": "fresh-cucumber.jpg",
//     "Fresh Oranges": "fresh-oranges.jpg",
//     "Fresh Grapes": "fresh-grapes.jpg",
//     "Fresh Mangoes": "fresh-mangoes.jpg",
//     "Fresh Papaya": "fresh-papaya.jpg",
//     "Basmati Rice": "basmati-rice.jpg",
//     "Wheat Flour": "wheat-flour.jpg",
//     "Toor Dal": "toor-dal.jpg",
//     "Moong Dal": "moong-dal.jpg",
//     "White Sugar": "white-sugar.jpg",
//     "Iodized Salt": "iodized-salt.jpg",
//     "Sunflower Oil": "sunflower-oil.jpg",
//     "Turmeric Powder": "turmeric-powder.jpg",
//     "Red Chilli Powder": "red-chilli-powder.jpg",
//     "Tea Powder": "tea-powder.jpg",
//     "Potato Chips": "potato-chips.jpg",
//     "Butter Biscuits": "butter-biscuits.jpg",
//     "Mixture Namkeen": "mixture-namkeen.jpg",
//     "Instant Noodles": "instant-noodles.jpg",
//     "Salted Popcorn": "salted-popcorn.jpg",
//     "Milk Chocolate": "milk-chocolate.jpg",
//     "Dark Chocolate": "dark-chocolate.jpg",
//     "Chocolate Wafer": "chocolate-wafer.jpg",
//     "Stainless Steel Kadai": "steel-kadai.jpg",
//     "Pressure Cooker": "pressure-cooker.jpg",
//     "Non Stick Tawa": "non-stick-tawa.jpg",
//     "Stainless Steel Saucepan": "steel-saucepan.jpg",
//     "Kitchen Spatula Set": "spatula-set.jpg",
//     "Food Storage Containers": "storage-containers.jpg",
//     "Fresh Green Capsicum": "green-capsicum.jpg",
//     "Fresh Broccoli": "broccoli.jpg",
//     "Fresh Watermelon": "watermelon.jpg",
//     "Fresh Pineapple": "pineapple.jpg",
//     "Chana Dal": "chana-dal.jpg",
//     "Cumin Seeds": "cumin-seeds.jpg",
//     "Masala Peanuts": "masala-peanuts.jpg",
//     "Chocolate Cookies": "chocolate-cookies.jpg",
//     "Stainless Steel Plates Set": "steel-plates.jpg",
//     "Kitchen Cooking Pot": "cooking-pot.jpg"
// };

// const getProductImage = (product) => {
//     const filename = productImages[product.name];

//     if (filename) {
//         return `/product-images/${filename}`;
//     }

//     return "https://placehold.co/400x300?text=Image+Not+Available";
// };

// function ProductList() {
//     const [products, setProducts] = useState([]);

//     const [cart, setCart] = useState(() => {
//         try {
//             const saved = localStorage.getItem("localmart-cart");
//             return saved ? JSON.parse(saved) : [];
//         } catch {
//             return [];
//         }
//     });

//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [selectedCategory, setSelectedCategory] = useState("All");
//     const [selectedProduct, setSelectedProduct] = useState(null);
//     const [showCheckout, setShowCheckout] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
//     const [message, setMessage] = useState("");
//     const [orderNumber, setOrderNumber] = useState("");

//     const [customer, setCustomer] = useState({
//         customerName: "",
//         mobileNumber: "",
//         deliveryAddress: "",
//         city: "Hyderabad",
//         pincode: ""
//     });

//     useEffect(() => {
//         fetchProducts();
//     }, []);

//     useEffect(() => {
//         localStorage.setItem("localmart-cart", JSON.stringify(cart));
//     }, [cart]);

//     const fetchProducts = async () => {
//         try {
//             const response = await API.get("/products");
//             setProducts(response.data);
//         } catch (error) {
//             console.error("Product loading error:", error);
//             setMessage("Unable to load products. Please check the backend.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const addToCart = (product) => {
//         setMessage("");

//         setCart((previousCart) => {
//             const existing = previousCart.find(
//                 (item) => item._id === product._id
//             );

//             if (product.stockQuantity <= 0) {
//                 setMessage("This product is out of stock.");
//                 return previousCart;
//             }

//             if (existing) {
//                 if (existing.quantity >= product.stockQuantity) {
//                     setMessage("Available stock limit reached.");
//                     return previousCart;
//                 }

//                 return previousCart.map((item) =>
//                     item._id === product._id
//                         ? {
//                             ...item,
//                             quantity: item.quantity + 1,
//                             price: product.price,
//                             stockQuantity: product.stockQuantity
//                         }
//                         : item
//                 );
//             }

//             return [
//                 ...previousCart,
//                 { ...product, quantity: 1 }
//             ];
//         });
//     };

//     const removeFromCart = (id) => {
//         setCart((previous) =>
//             previous.filter((item) => item._id !== id)
//         );
//     };

//     const increaseQuantity = (id) => {
//         setCart((previous) =>
//             previous.map((item) => {
//                 if (item._id !== id) return item;

//                 if (item.quantity >= item.stockQuantity) {
//                     setMessage("Available stock limit reached.");
//                     return item;
//                 }

//                 return {
//                     ...item,
//                     quantity: item.quantity + 1
//                 };
//             })
//         );
//     };

//     const decreaseQuantity = (id) => {
//         setCart((previous) =>
//             previous
//                 .map((item) =>
//                     item._id === id
//                         ? { ...item, quantity: item.quantity - 1 }
//                         : item
//                 )
//                 .filter((item) => item.quantity > 0)
//         );
//     };

//     const cartCount = cart.reduce(
//         (total, item) => total + item.quantity,
//         0
//     );

//     const cartTotal = cart.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//     );

//     const categories = [
//         "All",
//         ...new Set(products.map((item) => item.category))
//     ];

//     const filteredProducts = products.filter((product) => {
//         const matchesSearch = product.name
//             .toLowerCase()
//             .includes(searchTerm.toLowerCase());

//         const matchesCategory =
//             selectedCategory === "All" ||
//             product.category === selectedCategory;

//         return matchesSearch && matchesCategory;
//     });

//     const handleCustomerChange = (event) => {
//         const { name, value } = event.target;

//         setCustomer((previous) => ({
//             ...previous,
//             [name]: value
//         }));
//     };

//     const placeOrder = async (event) => {
//         event.preventDefault();
//         setMessage("");

//         if (cart.length === 0) {
//             setMessage("Your cart is empty.");
//             return;
//         }

//         if (!/^[6-9][0-9]{9}$/.test(customer.mobileNumber)) {
//             setMessage("Enter a valid 10-digit Indian mobile number.");
//             return;
//         }

//         if (!/^[0-9]{6}$/.test(customer.pincode)) {
//             setMessage("Enter a valid 6-digit pincode.");
//             return;
//         }

//         setSubmitting(true);

//         try {
//             const orderData = {
//                 ...customer,
//                 items: cart.map((item) => ({
//                     productId: item._id,
//                     quantity: item.quantity
//                 }))
//             };

//             const response = await API.post("/orders", orderData);

//             setOrderNumber(response.data.order._id);
//             setMessage("Your order has been placed successfully!");

//             setCart([]);
//             localStorage.removeItem("localmart-cart");

//             setCustomer({
//                 customerName: "",
//                 mobileNumber: "",
//                 deliveryAddress: "",
//                 city: "Hyderabad",
//                 pincode: ""
//             });

//             setShowCheckout(false);
//             setSelectedProduct(null);

//             await fetchProducts();

//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message ||
//                 "Order failed. Please try again."
//             );
//             await fetchProducts();
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     if (loading) {
//         return <h2>Loading LocalMart products...</h2>;
//     }

//     return (
//         <div className="product-container">

//             <header className="localmart-header">
//                 <h1>LocalMart</h1>
//                 <p className="subtitle">
//                     Your Local Marketplace – Fresh Products at Your Doorstep
//                 </p>
//                 <h3>🛒 Cart Items: {cartCount}</h3>
//             </header>

//             {message && (
//                 <div className="status-message">
//                     {message}
//                     {orderNumber && (
//                         <p>Order ID: {orderNumber}</p>
//                     )}
//                 </div>
//             )}

//             <div className="filter-section">
//                 <input
//                     className="search-input"
//                     type="text"
//                     placeholder="Search products..."
//                     value={searchTerm}
//                     onChange={(event) =>
//                         setSearchTerm(event.target.value)
//                     }
//                 />

//                 <select
//                     className="category-select"
//                     value={selectedCategory}
//                     onChange={(event) =>
//                         setSelectedCategory(event.target.value)
//                     }
//                 >
//                     {categories.map((category) => (
//                         <option key={category} value={category}>
//                             {category}
//                         </option>
//                     ))}
//                 </select>
//             </div>

//             <h2>Available Products</h2>

//             <div className="product-grid">
//                 {filteredProducts.length === 0 ? (
//                     <p>No products found.</p>
//                 ) : (
//                     filteredProducts.map((product) => (
//                         <div
//                             className="product-card"
//                             key={product._id}
//                         >
//                             <img
//                                 src={getProductImage(product)}
//                                 alt={product.name}
//                                 className="product-image"
//                                 onError={(event) => {
//                                     event.currentTarget.onerror = null;
//                                     event.currentTarget.src =
//                                         "https://placehold.co/400x300?text=Image+Not+Available";
//                                 }}
//                             />

//                             <div className="product-info">
//                                 <h2>{product.name}</h2>
//                                 <p>{product.description}</p>
//                                 <h3>₹{product.price}</h3>
//                                 <p>Category: {product.category}</p>
//                                 <p>
//                                     Available Stock: {product.stockQuantity}
//                                 </p>

//                                 <button
//                                     className="cart-button"
//                                     onClick={() => addToCart(product)}
//                                     disabled={product.stockQuantity <= 0}
//                                 >
//                                     {product.stockQuantity <= 0
//                                         ? "Out of Stock"
//                                         : "Add to Cart"}
//                                 </button>

//                                 <button
//                                     className="details-button"
//                                     onClick={() =>
//                                         setSelectedProduct(product)
//                                     }
//                                 >
//                                     View Details
//                                 </button>
//                             </div>
//                         </div>
//                     ))
//                 )}
//             </div>

//             {selectedProduct && (
//                 <div className="product-details">
//                     <button
//                         className="close-details"
//                         onClick={() => setSelectedProduct(null)}
//                     >
//                         ✕ Close
//                     </button>

//                     <img
//                         src={getProductImage(selectedProduct)}
//                         alt={selectedProduct.name}
//                         className="details-image"
//                         onError={(event) => {
//                             event.currentTarget.onerror = null;
//                             event.currentTarget.src =
//                                 "https://placehold.co/400x300?text=Image+Not+Available";
//                         }}
//                     />

//                     <h2>{selectedProduct.name}</h2>
//                     <p>{selectedProduct.description}</p>
//                     <h3>Price: ₹{selectedProduct.price}</h3>
//                     <p>Category: {selectedProduct.category}</p>
//                     <p>
//                         Available Stock: {selectedProduct.stockQuantity}
//                     </p>

//                     <button
//                         className="cart-button"
//                         onClick={() => addToCart(selectedProduct)}
//                         disabled={selectedProduct.stockQuantity <= 0}
//                     >
//                         Add to Cart
//                     </button>
//                 </div>
//             )}

//             <section className="cart-section">
//                 <h2>My Shopping Cart</h2>

//                 {cart.length === 0 ? (
//                     <p>Your cart is empty. Add products to continue.</p>
//                 ) : (
//                     <>
//                         <div className="cart-list">
//                             {cart.map((item) => (
//                                 <div
//                                     className="cart-item"
//                                     key={item._id}
//                                 >
//                                     <div>
//                                         <h3>{item.name}</h3>
//                                         <p>Price: ₹{item.price}</p>

//                                         <div className="quantity-controls">
//                                             <button
//                                                 className="quantity-button"
//                                                 onClick={() =>
//                                                     decreaseQuantity(item._id)
//                                                 }
//                                             >
//                                                 −
//                                             </button>

//                                             <span>{item.quantity}</span>

//                                             <button
//                                                 className="quantity-button"
//                                                 onClick={() =>
//                                                     increaseQuantity(item._id)
//                                                 }
//                                                 disabled={
//                                                     item.quantity >=
//                                                     item.stockQuantity
//                                                 }
//                                             >
//                                                 +
//                                             </button>
//                                         </div>

//                                         <p>
//                                             Subtotal: ₹
//                                             {item.price * item.quantity}
//                                         </p>
//                                     </div>

//                                     <button
//                                         className="remove-button"
//                                         onClick={() =>
//                                             removeFromCart(item._id)
//                                         }
//                                     >
//                                         Remove
//                                     </button>
//                                 </div>
//                             ))}
//                         </div>

//                         <h2 className="cart-total">
//                             Total Amount: ₹{cartTotal}
//                         </h2>

//                         <button
//                             className="checkout-button"
//                             onClick={() => setShowCheckout(true)}
//                         >
//                             Proceed to Checkout
//                         </button>
//                     </>
//                 )}
//             </section>

//             {showCheckout && (
//                 <section className="checkout-section">
//                     <h2>Checkout – Delivery Details</h2>

//                     <form onSubmit={placeOrder}>
//                         <label>Customer Name</label>
//                         <input
//                             type="text"
//                             name="customerName"
//                             value={customer.customerName}
//                             onChange={handleCustomerChange}
//                             placeholder="Enter your full name"
//                             required
//                         />

//                         <label>Mobile Number</label>
//                         <input
//                             type="tel"
//                             name="mobileNumber"
//                             value={customer.mobileNumber}
//                             onChange={handleCustomerChange}
//                             placeholder="10-digit mobile number"
//                             maxLength="10"
//                             required
//                         />

//                         <label>Delivery Address</label>
//                         <textarea
//                             name="deliveryAddress"
//                             value={customer.deliveryAddress}
//                             onChange={handleCustomerChange}
//                             placeholder="Enter your delivery address"
//                             required
//                         />

//                         <label>City</label>
//                         <input
//                             type="text"
//                             name="city"
//                             value={customer.city}
//                             onChange={handleCustomerChange}
//                             required
//                         />

//                         <label>Pincode</label>
//                         <input
//                             type="text"
//                             name="pincode"
//                             value={customer.pincode}
//                             onChange={handleCustomerChange}
//                             placeholder="6-digit pincode"
//                             maxLength="6"
//                             required
//                         />

//                         <h3>Payment Method: Cash on Delivery</h3>
//                         <h3>Order Total: ₹{cartTotal}</h3>

//                         <button
//                             type="submit"
//                             className="checkout-button"
//                             disabled={submitting}
//                         >
//                             {submitting
//                                 ? "Placing Order..."
//                                 : "Place Order"}
//                         </button>

//                         <button
//                             type="button"
//                             className="cancel-button"
//                             onClick={() => setShowCheckout(false)}
//                             disabled={submitting}
//                         >
//                             Cancel
//                         </button>
//                     </form>
//                 </section>
//             )}

//         </div>
//     );
// }

// export default ProductList;

import React, { useEffect, useState } from "react";
import API from "../api/axios";

function ProductList() {
    const [products, setProducts] = useState([]);

    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem("localmart-cart");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showCheckout, setShowCheckout] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [orderNumber, setOrderNumber] = useState("");

    const [customer, setCustomer] = useState({
        customerName: "",
        mobileNumber: "",
        deliveryAddress: "",
        city: "Hyderabad",
        pincode: ""
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        localStorage.setItem("localmart-cart", JSON.stringify(cart));
    }, [cart]);

    const fetchProducts = async () => {
        try {
            const response = await API.get("/products");
            setProducts(response.data);
        } catch (error) {
            console.error("Product loading error:", error);
            setMessage("Unable to load products. Please check the backend.");
        } finally {
            setLoading(false);
        }
    };

    const addToCart = (product) => {
        setMessage("");

        setCart((previousCart) => {
            const existing = previousCart.find(
                (item) => item._id === product._id
            );

            if (product.stockQuantity <= 0) {
                setMessage("This product is out of stock.");
                return previousCart;
            }

            if (existing) {
                if (existing.quantity >= product.stockQuantity) {
                    setMessage("Available stock limit reached.");
                    return previousCart;
                }

                return previousCart.map((item) =>
                    item._id === product._id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                            price: product.price,
                            stockQuantity: product.stockQuantity
                        }
                        : item
                );
            }

            return [
                ...previousCart,
                { ...product, quantity: 1 }
            ];
        });
    };

    const removeFromCart = (id) => {
        setCart((previous) =>
            previous.filter((item) => item._id !== id)
        );
    };

    const increaseQuantity = (id) => {
        setCart((previous) =>
            previous.map((item) => {
                if (item._id !== id) return item;

                if (item.quantity >= item.stockQuantity) {
                    setMessage("Available stock limit reached.");
                    return item;
                }

                return {
                    ...item,
                    quantity: item.quantity + 1
                };
            })
        );
    };

    const decreaseQuantity = (id) => {
        setCart((previous) =>
            previous
                .map((item) =>
                    item._id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const categories = [
        "All",
        ...new Set(products.map((item) => item.category))
    ];

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const handleCustomerChange = (event) => {
        const { name, value } = event.target;

        setCustomer((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const placeOrder = async (event) => {
        event.preventDefault();
        setMessage("");

        if (cart.length === 0) {
            setMessage("Your cart is empty.");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(customer.mobileNumber)) {
            setMessage("Enter a valid 10-digit Indian mobile number.");
            return;
        }

        if (!/^[0-9]{6}$/.test(customer.pincode)) {
            setMessage("Enter a valid 6-digit pincode.");
            return;
        }

        setSubmitting(true);

        try {
            const orderData = {
                ...customer,
                items: cart.map((item) => ({
                    productId: item._id,
                    quantity: item.quantity
                }))
            };

            const response = await API.post("/orders", orderData);

            setOrderNumber(response.data.order._id);
            setMessage("Your order has been placed successfully!");

            setCart([]);
            localStorage.removeItem("localmart-cart");

            setCustomer({
                customerName: "",
                mobileNumber: "",
                deliveryAddress: "",
                city: "Hyderabad",
                pincode: ""
            });

            setShowCheckout(false);
            setSelectedProduct(null);

            await fetchProducts();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Order failed. Please try again."
            );
            await fetchProducts();
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <h2>Loading LocalMart products...</h2>;
    }

    return (
        <div className="product-container">

            <header className="localmart-header">
                <h1>LocalMart</h1>
                <p className="subtitle">
                    Your Local Marketplace – Fresh Products at Your Doorstep
                </p>
                <h3>🛒 Cart Items: {cartCount}</h3>
            </header>

            {message && (
                <div className="status-message">
                    {message}
                    {orderNumber && (
                        <p>Order ID: {orderNumber}</p>
                    )}
                </div>
            )}

            <div className="filter-section">
                <input
                    className="search-input"
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(event) =>
                        setSearchTerm(event.target.value)
                    }
                />

                <select
                    className="category-select"
                    value={selectedCategory}
                    onChange={(event) =>
                        setSelectedCategory(event.target.value)
                    }
                >
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            <h2>Available Products</h2>

            <div className="product-grid">
                {filteredProducts.length === 0 ? (
                    <p>No products found.</p>
                ) : (
                    filteredProducts.map((product) => (
                        <div
                            className="product-card"
                            key={product._id}
                        >
                            <img
                                src={
                                    product.imageUrl ||
                                    "https://placehold.co/400x300?text=LocalMart"
                                }
                                alt={product.name}
                                className="product-image"
                            />

                            <div className="product-info">
                                <h2>{product.name}</h2>
                                <p>{product.description}</p>
                                <h3>₹{product.price}</h3>
                                <p>Category: {product.category}</p>
                                <p>
                                    Available Stock: {product.stockQuantity}
                                </p>

                                <button
                                    className="cart-button"
                                    onClick={() => addToCart(product)}
                                    disabled={product.stockQuantity <= 0}
                                >
                                    {product.stockQuantity <= 0
                                        ? "Out of Stock"
                                        : "Add to Cart"}
                                </button>

                                <button
                                    className="details-button"
                                    onClick={() =>
                                        setSelectedProduct(product)
                                    }
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedProduct && (
                <div className="product-details">
                    <button
                        className="close-details"
                        onClick={() => setSelectedProduct(null)}
                    >
                        ✕ Close
                    </button>

                    <img
                        src={
                            selectedProduct.imageUrl ||
                            "https://placehold.co/400x300?text=LocalMart"
                        }
                        alt={selectedProduct.name}
                        className="details-image"
                    />

                    <h2>{selectedProduct.name}</h2>
                    <p>{selectedProduct.description}</p>
                    <h3>Price: ₹{selectedProduct.price}</h3>
                    <p>Category: {selectedProduct.category}</p>
                    <p>
                        Available Stock: {selectedProduct.stockQuantity}
                    </p>

                    <button
                        className="cart-button"
                        onClick={() => addToCart(selectedProduct)}
                        disabled={selectedProduct.stockQuantity <= 0}
                    >
                        Add to Cart
                    </button>
                </div>
            )}

            <section className="cart-section">
                <h2>My Shopping Cart</h2>

                {cart.length === 0 ? (
                    <p>Your cart is empty. Add products to continue.</p>
                ) : (
                    <>
                        <div className="cart-list">
                            {cart.map((item) => (
                                <div
                                    className="cart-item"
                                    key={item._id}
                                >
                                    <div>
                                        <h3>{item.name}</h3>
                                        <p>Price: ₹{item.price}</p>

                                        <div className="quantity-controls">
                                            <button
                                                className="quantity-button"
                                                onClick={() =>
                                                    decreaseQuantity(item._id)
                                                }
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                className="quantity-button"
                                                onClick={() =>
                                                    increaseQuantity(item._id)
                                                }
                                                disabled={
                                                    item.quantity >=
                                                    item.stockQuantity
                                                }
                                            >
                                                +
                                            </button>
                                        </div>

                                        <p>
                                            Subtotal: ₹
                                            {item.price * item.quantity}
                                        </p>
                                    </div>

                                    <button
                                        className="remove-button"
                                        onClick={() =>
                                            removeFromCart(item._id)
                                        }
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <h2 className="cart-total">
                            Total Amount: ₹{cartTotal}
                        </h2>

                        <button
                            className="checkout-button"
                            onClick={() => setShowCheckout(true)}
                        >
                            Proceed to Checkout
                        </button>
                    </>
                )}
            </section>

            {showCheckout && (
                <section className="checkout-section">
                    <h2>Checkout – Delivery Details</h2>

                    <form onSubmit={placeOrder}>
                        <label>Customer Name</label>
                        <input
                            type="text"
                            name="customerName"
                            value={customer.customerName}
                            onChange={handleCustomerChange}
                            placeholder="Enter your full name"
                            required
                        />

                        <label>Mobile Number</label>
                        <input
                            type="tel"
                            name="mobileNumber"
                            value={customer.mobileNumber}
                            onChange={handleCustomerChange}
                            placeholder="10-digit mobile number"
                            maxLength="10"
                            required
                        />

                        <label>Delivery Address</label>
                        <textarea
                            name="deliveryAddress"
                            value={customer.deliveryAddress}
                            onChange={handleCustomerChange}
                            placeholder="Enter your delivery address"
                            required
                        />

                        <label>City</label>
                        <input
                            type="text"
                            name="city"
                            value={customer.city}
                            onChange={handleCustomerChange}
                            required
                        />

                        <label>Pincode</label>
                        <input
                            type="text"
                            name="pincode"
                            value={customer.pincode}
                            onChange={handleCustomerChange}
                            placeholder="6-digit pincode"
                            maxLength="6"
                            required
                        />

                        <h3>Payment Method: Cash on Delivery</h3>
                        <h3>Order Total: ₹{cartTotal}</h3>

                        <button
                            type="submit"
                            className="checkout-button"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Placing Order..."
                                : "Place Order"}
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => setShowCheckout(false)}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                    </form>
                </section>
            )}

        </div>
    );
}

export default ProductList;
