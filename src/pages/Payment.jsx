import { useState } from 'react';
import { processPayment } from '../services/api';

function Payment({ navigate, pendingOrderId }) {
    const [method, setMethod] = useState('UPI');
    const [processing, setProcessing] = useState(false);
    const [result, setResult] = useState(null);

    const handlePay = () => {
        if (!pendingOrderId) {
            navigate('home');
            return;
        }
        setProcessing(true);
        processPayment({ orderId: pendingOrderId, method: method })
            .then((data) => {
                setResult(data);
                setProcessing(false);
            })
            .catch((err) => {
                console.error(err);
                alert('Payment failed. Please try again.');
                setProcessing(false);
            });
    };

    if (result) {
        return (
            <div className="container mt-5" style={{ maxWidth: '450px' }}>
                <div className="card p-4 text-center">
                    <h3 className="text-success mb-3">✅ Payment Successful!</h3>
                    <p className="mb-1"><strong>Transaction ID:</strong> {result.transactionId}</p>
                    <p className="mb-1"><strong>Method:</strong> {result.method}</p>
                    <p className="mb-3"><strong>Order ID:</strong> {result.orderId}</p>
                    <button className="btn btn-primary" onClick={() => navigate('orders')}>
                        View My Orders
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5" style={{ maxWidth: '450px' }}>
            <div className="card p-4">
                <h3 className="mb-4">Complete Payment</h3>
                <p className="text-muted">Order #{pendingOrderId}</p>

                <label className="form-label">Select Payment Method</label>
                <div className="mb-4">
                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="method"
                            id="upi"
                            checked={method === 'UPI'}
                            onChange={() => setMethod('UPI')}
                        />
                        <label className="form-check-label" htmlFor="upi">UPI</label>
                    </div>
                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="method"
                            id="card"
                            checked={method === 'CARD'}
                            onChange={() => setMethod('CARD')}
                        />
                        <label className="form-check-label" htmlFor="card">Credit / Debit Card</label>
                    </div>
                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="method"
                            id="cod"
                            checked={method === 'COD'}
                            onChange={() => setMethod('COD')}
                        />
                        <label className="form-check-label" htmlFor="cod">Cash on Delivery</label>
                    </div>
                </div>

                <button className="btn btn-success w-100" onClick={handlePay} disabled={processing}>
                    {processing ? 'Processing...' : 'Pay Now'}
                </button>
            </div>
        </div>
    );
}

export default Payment;