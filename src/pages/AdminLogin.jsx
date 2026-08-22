import { useState } from 'react';
import { adminLogin } from '../services/api';

function AdminLogin({ navigate }) {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Sending data:', formData);
        adminLogin(formData)
            .then(() => {
                localStorage.setItem('isAdmin', 'true');
                navigate('adminDashboard');
            })
            .catch((err) => {
                console.log('Error:', err);
                setError('Invalid admin credentials');
            });
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
            <h2 className="mb-4">Admin Login</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input type="text" name="username" className="form-control" onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" name="password" className="form-control" onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-dark w-100">Login</button>
            </form>
        </div>
    );
}

export default AdminLogin;