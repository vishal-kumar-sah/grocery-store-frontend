function Navbar({ navigate, searchTerm, setSearchTerm }) {
    const customer = JSON.parse(localStorage.getItem('customer'));

    const handleLogout = () => {
        localStorage.removeItem('customer');
        alert('Logged out successfully');
        navigate('home');
    };

    return (
        <nav className="navbar navbar-dark">
            <div className="container-fluid d-flex align-items-center flex-wrap gap-2 gap-md-4">
                <span className="navbar-brand mb-0" style={{ cursor: 'pointer' }} onClick={() => navigate('home')}>
                    Grocery<span style={{ color: '#ffe500' }}>Mart</span>
                </span>

                <input
                    type="text"
                    className="search-bar"
                    placeholder="Search for grocery items..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        navigate('home');
                    }}
                />

                <div className="d-flex gap-3 gap-md-4 align-items-center ms-md-auto flex-wrap">
                    <span className="nav-link-item" onClick={() => navigate('home')}>Home</span>
                    {customer ? (
                        <>
                            <span className="nav-link-item" onClick={() => navigate('orders')}>My Orders</span>
                            <span className="text-white" style={{ fontSize: '0.85rem' }}>Hi, {customer.name}</span>
                            <button className="btn btn-sm btn-light" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-sm btn-light fw-bold" onClick={() => navigate('login')}>Login</button>
                            <span className="nav-link-item" onClick={() => navigate('register')}>Sign Up</span>
                        </>
                    )}
                    <span className="nav-link-item" onClick={() => navigate('cart')}>🛒 Cart</span>
                    <span className="nav-link-item" style={{ color: '#ffe500' }} onClick={() => navigate('adminLogin')}>Admin</span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;