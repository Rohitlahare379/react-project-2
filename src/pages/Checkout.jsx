import { useCart } from '../hooks/useCart';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { formatPrice, calculateCartTotal } from '../utils/helpers';
import { useState } from 'react';
import { FiStar, FiCheckCircle } from 'react-icons/fi';

// Schema for validation
const schema = yup.object().shape({
    firstName: yup.string().required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    address: yup.string().required('Address is required'),
    city: yup.string().required('City is required'),
    zip: yup.string().required('Zip code is required').matches(/^[0-9]+$/, 'Must be only digits').min(5, 'Must be exactly 5 digits').max(5, 'Must be exactly 5 digits'),
    cardName: yup.string().required('Name on card is required'),
    cardNumber: yup.string().required('Card number is required').matches(/^[0-9]{16}$/, 'Must be 16 digits'),
    expiry: yup.string().required('Expiry date is required').matches(/^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/, 'Invalid format (MM/YY)'),
    cvv: yup.string().required('CVV is required').matches(/^[0-9]{3,4}$/, 'Must be 3 or 4 digits')
});

function Checkout() {
    const { cart, clearCart } = useCart();
    const navigate = useNavigate();
    const [showFeedback, setShowFeedback] = useState(false);
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const total = calculateCartTotal(cart);
    const tax = total * 0.10;
    const grandTotal = total + tax;

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {
        const orderId = uuidv4();
        const shortOrderId = orderId.split('-')[0].toUpperCase();

        // Save order to localStorage
        const newOrder = {
            id: shortOrderId,
            date: new Date().toISOString(),
            items: cart,
            total: grandTotal,
            shipping: data
        };
        const pastOrders = JSON.parse(localStorage.getItem('orders')) || [];
        localStorage.setItem('orders', JSON.stringify([newOrder, ...pastOrders]));

        clearCart();
        setShowFeedback(true);
    };

    const submitFeedback = () => {
        toast.dismiss();
        toast.success("Thank you for your feedback!");
        setTimeout(() => navigate('/orders'), 1000);
    };

    if (showFeedback) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="checkout-wrapper"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}
            >
                <FiCheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
                <h2 style={{ marginBottom: '1rem' }}>Order Placed Successfully!</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>How was your shopping experience?</p>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    {[...Array(5)].map((star, index) => {
                        index += 1;
                        return (
                            <button
                                key={index}
                                onClick={() => setRating(index)}
                                onMouseEnter={() => setHover(index)}
                                onMouseLeave={() => setHover(rating)}
                                style={{
                                    fontSize: '2.5rem',
                                    color: index <= (hover || rating) ? '#f59e0b' : 'var(--border)'
                                }}
                            >
                                <FiStar fill={index <= (hover || rating) ? '#f59e0b' : 'none'} />
                            </button>
                        );
                    })}
                </div>

                <div style={{ width: '100%', maxWidth: '500px' }}>
                    <textarea
                        placeholder="Leave a comment (optional)..."
                        rows="4"
                        style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'transparent', color: 'var(--text-main)', marginBottom: '1.5rem', outline: 'none' }}
                    ></textarea>

                    <button className="btn-primary" style={{ width: '100%' }} onClick={submitFeedback}>
                        Submit Feedback
                    </button>
                    <button className="btn-outline" style={{ width: '100%', marginTop: '1rem', border: 'none' }} onClick={() => {
                        toast.dismiss();
                        navigate('/orders');
                    }}>
                        Skip
                    </button>
                </div>
            </motion.div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="empty-wrapper">
                <p>Your cart is empty. Please add items to proceed with checkout.</p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h2>Checkout</h2>

            <div className="cart-layout" style={{ marginTop: '2rem' }}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="checkout-section">
                        <h3 style={{ marginBottom: '1.5rem' }}>Shipping Information</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">First Name</label>
                                <input {...register("firstName")} className="form-input" />
                                <p className="error-text">{errors.firstName?.message}</p>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Last Name</label>
                                <input {...register("lastName")} className="form-input" />
                                <p className="error-text">{errors.lastName?.message}</p>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input {...register("email")} className="form-input" type="email" />
                            <p className="error-text">{errors.email?.message}</p>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <input {...register("address")} className="form-input" />
                            <p className="error-text">{errors.address?.message}</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">City</label>
                                <input {...register("city")} className="form-input" />
                                <p className="error-text">{errors.city?.message}</p>
                            </div>
                            <div className="form-group">
                                <label className="form-label">ZIP Code</label>
                                <input {...register("zip")} className="form-input" />
                                <p className="error-text">{errors.zip?.message}</p>
                            </div>
                        </div>
                    </div>

                    <div className="checkout-section" style={{ marginTop: '3rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Payment Information</h3>
                        <div className="form-group">
                            <label className="form-label">Name on Card</label>
                            <input {...register("cardName")} className="form-input" />
                            <p className="error-text">{errors.cardName?.message}</p>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Card Number</label>
                            <input {...register("cardNumber")} className="form-input" placeholder="1234567890123456" />
                            <p className="error-text">{errors.cardNumber?.message}</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">Expiry (MM/YY)</label>
                                <input {...register("expiry")} className="form-input" placeholder="12/25" />
                                <p className="error-text">{errors.expiry?.message}</p>
                            </div>
                            <div className="form-group">
                                <label className="form-label">CVV</label>
                                <input {...register("cvv")} className="form-input" placeholder="123" />
                                <p className="error-text">{errors.cvv?.message}</p>
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: '2rem', width: '100%' }}>
                        Place Order
                    </button>
                </form>

                <div className="cart-summary" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                    <div style={{ marginBottom: '1.5rem', maxHeight: '300px', overflowY: 'auto' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                <span style={{ flex: 1, paddingRight: '1rem' }}>{item.title} x {item.quantity}</span>
                                <span style={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (10%)</span>
                            <span>{formatPrice(tax)}</span>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>{formatPrice(grandTotal)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default Checkout;
