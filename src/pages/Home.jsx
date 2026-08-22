import { useState, useEffect } from 'react';
import { getProducts, addToCart } from '../services/api';

function Home({ navigate, searchTerm }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [quantities, setQuantities] = useState({});

    useEffect(() => {
        getProducts()
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching products:', err);
                setError('Could not load products. Please check if the server is running.');
                setLoading(false);
            });
    }, []);

    const getQuantity = (productId) => quantities[productId] || 1;

    const increaseQty = (productId) => {
        setQuantities({ ...quantities, [productId]: getQuantity(productId) + 1 });
    };

    const decreaseQty = (productId) => {
        const current = getQuantity(productId);
        if (current > 1) {
            setQuantities({ ...quantities, [productId]: current - 1 });
        }
    };

    const handleAddToCart = (productId) => {
        const customer = JSON.parse(localStorage.getItem('customer'));

        if (!customer) {
            alert('Please login first to add items to cart');
            navigate('login');
            return;
        }

        const qty = getQuantity(productId);

        addToCart({ customerId: customer.id, productId: productId, quantity: qty })
            .then(() => {
                alert(`Added ${qty} item(s) to cart!`);
                setQuantities({ ...quantities, [productId]: 1 });
            })
            .catch((error) => {
                console.error('Error adding to cart:', error);
                alert('Failed to add to cart');
            });
    };

    // Product ID ke basis par FIXED rating/discount generate karo (har render pe same rahega)
    const getFixedRating = (id) => {
        const seed = (id * 37) % 10;
        return (4 + seed / 10).toFixed(1);
    };

    const getFixedDiscount = (id) => {
        const seed = (id * 53) % 15;
        return 10 + seed;
    };

    const getOriginalPrice = (price) => (price * 1.2).toFixed(0);

    const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

    const filteredProducts = products
        .filter((product) => selectedCategory === 'All' || product.category === selectedCategory)
        .filter((product) => product.name.toLowerCase().includes((searchTerm || '').toLowerCase()));

    if (loading) return <p className="text-center mt-5">Loading products...</p>;
    if (error) return <p className="text-center mt-5 text-danger">{error}</p>;

    return (
        <div className="container-fluid px-3 px-md-4 mt-4">

            {/* Category Filter Bar */}
            <div className="d-flex gap-2 mb-4 flex-wrap">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <h5 className="mb-3">
                {searchTerm ? `Search results for "${searchTerm}"` : `${selectedCategory} Products`}
            </h5>

            {filteredProducts.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div className="row g-3">
                    {filteredProducts.map((product) => {
                        const qty = getQuantity(product.id);
                        const totalPrice = (product.price * qty).toFixed(2);

                        return (
                            <div className="col-6 col-md-3" key={product.id}>
                                <div className="product-card">
                                    {product.imageUrl ? (
                                        <img src={product.imageUrl} alt={product.name} className="product-image" />
                                    ) : (
                                        <div className="product-image-placeholder">🛍️</div>
                                    )}
                                    <div className="product-name">{product.name}</div>
                                    <div className="product-desc">{product.description}</div>

                                    <span className="rating-badge">
                                        {getFixedRating(product.id)} ★
                                    </span>

                                    <div className="price-row">
                                        <span className="current-price">₹{product.price}</span>
                                        <span className="original-price">₹{getOriginalPrice(product.price)}</span>
                                    </div>
                                    <div className="discount-text mb-1">{getFixedDiscount(product.id)}% off</div>

                                    <div className="stock-badge mb-2">
                                        {product.stockQuantity > 0 ? `In Stock: ${product.stockQuantity}` : 'Out of Stock'}
                                    </div>

                                    {/* Quantity Selector */}
                                    <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                                        <button className="btn btn-sm btn-outline-secondary" onClick={() => decreaseQty(product.id)}>−</button>
                                        <span className="fw-bold">{qty}</span>
                                        <button className="btn btn-sm btn-outline-secondary" onClick={() => increaseQty(product.id)}>+</button>
                                    </div>

                                    {qty > 1 && (
                                        <div className="text-center mb-2 fw-bold" style={{ color: '#2874f0' }}>
                                            Total: ₹{totalPrice}
                                        </div>
                                    )}

                                    <button
                                        className="btn btn-add-cart"
                                        onClick={() => handleAddToCart(product.id)}
                                        disabled={product.stockQuantity === 0}
                                    >
                                        ADD TO CART
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Home;