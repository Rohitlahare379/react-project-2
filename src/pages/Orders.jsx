import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';

function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
        setOrders(savedOrders);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="orders-wrapper"
        >
            <div className="section-title" style={{ marginBottom: '2rem' }}>
                <h2>My Orders</h2>
                <span style={{ color: 'var(--text-muted)' }}>{orders.length} past orders</span>
            </div>

            {orders.length === 0 ? (
                <div className="empty-wrapper" style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                    <p>You haven't placed any orders yet.</p>
                    <Link to="/products" className="btn-primary" style={{ marginTop: '1rem' }}>
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {orders.map((order, index) => (
                        <div key={index} className="order-card" style={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius)',
                            overflow: 'hidden'
                        }}>
                            <div className="order-header" style={{
                                backgroundColor: 'var(--bg-color)',
                                padding: '1.5rem',
                                borderBottom: '1px solid var(--border)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Order Placed</div>
                                    <div style={{ fontWeight: 600 }}>{new Date(order.date).toLocaleDateString()}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Total</div>
                                    <div style={{ fontWeight: 600 }}>{formatPrice(order.total)}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Ship To</div>
                                    <div style={{ fontWeight: 600 }}>{order.shipping.firstName} {order.shipping.lastName}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Order #</div>
                                    <div style={{ fontWeight: 600 }}>{order.id}</div>
                                </div>
                            </div>

                            <div className="order-items" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {order.items.map(item => (
                                    <Link to={`/products/${item.id}`} key={item.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', textDecoration: 'none', color: 'inherit', transition: 'all 0.2s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(10px)'; e.currentTarget.querySelector('h4').style.color = 'var(--primary)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.querySelector('h4').style.color = 'inherit'; }}>
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundColor: '#fff',
                                            padding: '0.5rem',
                                            borderRadius: '8px',
                                            border: '1px solid var(--border)',
                                            flexShrink: 0
                                        }}>
                                            <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                        </div>
                                        <div>
                                            <h4 style={{ marginBottom: '0.5rem', transition: 'color 0.2s ease' }}>{item.title}</h4>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                                Qty: {item.quantity} • {formatPrice(item.price * item.quantity)}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </motion.div>
    );
}

export default Orders;
