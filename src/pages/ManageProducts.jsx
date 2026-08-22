import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../services/api';

function ManageProducts({ navigate }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = () => {
        getProducts()
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    };

    const handleDelete = (productId) => {
        if (window.confirm('Delete this product permanently?')) {
            deleteProduct(productId).then(() => loadProducts());
        }
    };

    if (loading) return <p className="text-center mt-5">Loading products...</p>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Manage Products</h2>
                <div className="d-flex gap-2">
                    <button className="btn btn-success" onClick={() => navigate('addProduct')}>+ Add Product</button>
                    <button className="btn btn-outline-secondary" onClick={() => navigate('adminDashboard')}>Back to Dashboard</button>
                </div>
            </div>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td>₹{product.price}</td>
                            <td>{product.stockQuantity}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}>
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

export default ManageProducts;