import { useState } from 'react';
import { addProduct } from '../services/api';

function AddProduct({ navigate }) {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        imageUrl: '',
        stockQuantity: '',
        isAvailable: true
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const productData = {
            ...formData,
            price: parseFloat(formData.price),
            stockQuantity: parseInt(formData.stockQuantity),
            isAvailable: true
        };

        addProduct(productData)
            .then(() => {
                setMessage('Product added successfully!');
                setFormData({
                    name: '', description: '', price: '', category: '',
                    imageUrl: '', stockQuantity: '', isAvailable: true
                });
            })
            .catch((err) => {
                console.error(err);
                setMessage('Failed to add product. Please try again.');
            });
    };

    return (
        <div className="container mt-4" style={{ maxWidth: '500px' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Add New Product</h2>
                <button className="btn btn-outline-secondary" onClick={() => navigate('adminDashboard')}>
                    Back to Dashboard
                </button>
            </div>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea name="description" className="form-control" value={formData.description} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Price (₹)</label>
                    <input type="number" step="0.01" name="price" className="form-control" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Category</label>
                    <input type="text" name="category" className="form-control" placeholder="e.g. Fruits, Vegetables, Dairy" value={formData.category} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input type="text" name="imageUrl" className="form-control" placeholder="https://..." value={formData.imageUrl} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Stock Quantity</label>
                    <input type="number" name="stockQuantity" className="form-control" value={formData.stockQuantity} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-primary w-100">Add Product</button>
            </form>
        </div>
    );
}

export default AddProduct;