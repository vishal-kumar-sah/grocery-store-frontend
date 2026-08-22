import { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus, deleteOrder } from '../services/api';

function AdminDashboard({ navigate }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (localStorage.getItem('isAdmin') !== 'true') {
            navigate('adminLogin');
            return;
        }
        loadOrders();
    }, []);

    const loadOrders = () => {
        getAllOrders()
            .then((data) => {
                setOrders(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    };

    const handleStatusChange = (orderId, newStatus) => {
        updateOrderStatus(orderId, newStatus).then(() => loadOrders());
    };

    const handleDeleteOrder = (orderId) => {
        if (window.confirm('Delete this order permanently?')) {
            deleteOrder(orderId).then(() => loadOrders());
        }
    };

    if (loading) return <p className="text-center mt-5">Loading orders...</p>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Admin Dashboard — All Orders</h1>
                <div className="d-flex gap-2">
                    <button className="btn btn-success" onClick={() => navigate('addProduct')}>
                        + Add New Product
                    </button>
                    <button className="btn btn-primary" onClick={() => navigate('manageProducts')}>
                        Manage Products
                    </button>
                </div>
            </div>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Address</th>
                        <th>Status</th>
                        <th>Update Status</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customer?.name}</td>
                            <td>₹{order.totalAmount}</td>
                            <td>{order.shippingAddress}</td>
                            <td>{order.orderStatus}</td>
                            <td>
                                <select
                                    className="form-select"
                                    value={order.orderStatus}
                                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                >
                                    <option value="PENDING">PENDING</option>
                                    <option value="CONFIRMED">CONFIRMED</option>
                                    <option value="SHIPPED">SHIPPED</option>
                                    <option value="DELIVERED">DELIVERED</option>
                                </select>
                            </td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDeleteOrder(order.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboard;