import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Payment from './pages/Payment';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddProduct from './pages/AddProduct';
import ManageProducts from './pages/ManageProducts';
import './App.css';

function App() {
    const [page, setPage] = useState('home');
    const [searchTerm, setSearchTerm] = useState('');
    const [pendingOrderId, setPendingOrderId] = useState(null);

    const navigate = (pageName) => setPage(pageName);

    const renderPage = () => {
        switch (page) {
            case 'home': return <Home navigate={navigate} searchTerm={searchTerm} />;
            case 'login': return <Login navigate={navigate} />;
            case 'register': return <Register navigate={navigate} />;
            case 'cart': return <Cart navigate={navigate} setPendingOrderId={setPendingOrderId} />;
            case 'orders': return <Orders navigate={navigate} />;
            case 'payment': return <Payment navigate={navigate} pendingOrderId={pendingOrderId} />;
            case 'adminLogin': return <AdminLogin navigate={navigate} />;
            case 'adminDashboard': return <AdminDashboard navigate={navigate} />;
            case 'addProduct': return <AddProduct navigate={navigate} />;
            case 'manageProducts': return <ManageProducts navigate={navigate} />;
            default: return <Home navigate={navigate} searchTerm={searchTerm} />;
        }
    };

    return (
        <div>
            <Navbar navigate={navigate} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            {renderPage()}
        </div>
    );
}

export default App;