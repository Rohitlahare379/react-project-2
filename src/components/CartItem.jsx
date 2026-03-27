import { useCart } from '../hooks/useCart';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

function CartItem({ item }) {
    const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

    return (
        <motion.div
            className="cart-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            <img src={item.image} alt={item.title} className="cart-item-img" />

            <div className="cart-item-info">
                <h4 className="cart-item-title">{item.title}</h4>
                <span className="card-category">{item.category}</span>
                <div className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
            </div>

            <div className="qty-controls">
                <button className="qty-btn" onClick={() => decreaseQuantity(item.id)}>
                    <FiMinus />
                </button>
                <span style={{ fontWeight: 600, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                <button className="qty-btn" onClick={() => increaseQuantity(item.id)}>
                    <FiPlus />
                </button>
            </div>

            <button className="cart-remove" onClick={() => {
                removeFromCart(item.id);
                toast.success('Removed from Cart');
            }}>
                <FiTrash2 />
            </button>
        </motion.div>
    );
}

export default CartItem;
