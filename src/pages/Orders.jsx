import { useState, useEffect } from 'react';
import { getOrders, deleteOrder } from '../services/api';

function Orders({ navigate }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const customer = JSON.parse(localStorage.getItem('customer'));

    useEffect(() => {
        if (!customer) {
            navigate('login');
            return;
        }
        loadOrders();
    }, []);

    const loadOrders = () => {
        getOrders(customer.id)
            .then((data) => {
                setOrders(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    };

    const handleDelete = (orderId) => {
        if (window.confirm('Delete this order from your history?')) {
            deleteOrder(orderId).then(() => loadOrders());
        }
    };

    const getStatusBadge = (status) => {
        const colors = { PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'primary', DELIVERED: 'success' };
        return colors[status] || 'secondary';
    };

    if (loading) return <p className="text-center mt-5">Loading orders...</p>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">My Orders</h1>
            {orders.length === 0 ? (
                <p>You have no orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="card mb-3" key={order.id}>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                                <h5>Order #{order.id}</h5>
                                <div className="d-flex gap-2 align-items-center">
                                    <span className={`badge bg-${getStatusBadge(order.orderStatus)}`}>{order.orderStatus}</span>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(order.id)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                            <p className="mb-1">Total: ₹{order.totalAmount}</p>
                            <p className="mb-1">Shipping to: {order.shippingAddress}</p>
                            <p className="text-muted mb-0">Ordered on: {new Date(order.orderDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default Orders;