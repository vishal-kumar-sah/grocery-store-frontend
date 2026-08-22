import { useState, useEffect } from 'react';
import { getCart, removeFromCart, checkout } from '../services/api';

function Cart({ navigate, setPendingOrderId }) {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [address, setAddress] = useState('');
    const [locating, setLocating] = useState(false);
    const customer = JSON.parse(localStorage.getItem('customer'));

    useEffect(() => {
        if (!customer) {
            alert('Please login first');
            navigate('login');
            return;
        }
        loadCart();
    }, []);

    const loadCart = () => {
        getCart(customer.id)
            .then((data) => {
                setCartItems(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    };

    const handleRemove = (cartId) => {
        removeFromCart(cartId).then(() => loadCart());
    };

    const calculateTotal = () => {
        return cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2);
    };

    const handleUseLocation = () => {
        if (!navigator.geolocation) {
            alert('Location detection is not supported by your browser');
            return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
                    .then((res) => res.json())
                    .then((data) => {
                        setAddress(data.display_name || `${latitude}, ${longitude}`);
                        setLocating(false);
                    })
                    .catch(() => {
                        setAddress(`Lat: ${latitude}, Long: ${longitude}`);
                        setLocating(false);
                    });
            },
            (error) => {
                console.error(error);
                alert('Could not detect location. Please allow location access or enter address manually.');
                setLocating(false);
            }
        );
    };

    const handleCheckout = () => {
        if (!address) {
            alert('Please enter a shipping address');
            return;
        }
        checkout({ customerId: customer.id, shippingAddress: address })
            .then((order) => {
                setPendingOrderId(order.id);
                navigate('payment');
            })
            .catch((error) => {
                console.error(error);
                alert('Checkout failed');
            });
    };

    if (loading) return <p className="text-center mt-5">Loading cart...</p>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map((item) => (
                        <div className="card mb-3" key={item.id}>
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h5>{item.product.name}</h5>
                                    <p className="mb-0">₹{item.product.price} x {item.quantity} = ₹{(item.product.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <button className="btn btn-danger" onClick={() => handleRemove(item.id)}>Remove</button>
                            </div>
                        </div>
                    ))}
                    <h4 className="mt-4">Total: ₹{calculateTotal()}</h4>

                    <div className="mb-3 mt-4">
                        <label className="form-label">Shipping Address</label>
                        <div className="d-flex gap-2">
                            <input
                                type="text"
                                className="form-control"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Enter your address"
                            />
                            <button
                                className="btn btn-outline-primary text-nowrap"
                                onClick={handleUseLocation}
                                disabled={locating}
                            >
                                {locating ? 'Detecting...' : '📍 Use My Location'}
                            </button>
                        </div>
                    </div>

                    <button className="btn btn-success w-100" onClick={handleCheckout}>
                        Proceed to Payment
                    </button>
                </>
            )}
        </div>
    );
}

export default Cart;