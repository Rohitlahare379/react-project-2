import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { calculateCartTotal, formatPrice } from '../utils/helpers';

function Cart() {
  const { cart } = useCart();

  const total = calculateCartTotal(cart);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="section-title">
        <h2>Shopping Cart</h2>
        <span style={{ color: 'var(--text-muted)' }}>{cart.length} items</span>
      </div>

      {cart.length === 0 ? (
        <div className="empty-wrapper">
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn-primary" style={{ marginTop: '1rem' }}>
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <AnimatePresence>
              {cart.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </div>

          <div className="cart-summary">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>{formatPrice(total * 0.10)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(total * 1.10)}</span>
            </div>

            <Link to="/checkout" className="btn-primary" style={{ width: '100%' }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Cart;