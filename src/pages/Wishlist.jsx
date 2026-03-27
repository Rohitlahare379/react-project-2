import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Wishlist() {
    const { wishlist } = useWishlist();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className="section-title">
                <h2>Your Wishlist</h2>
                <span style={{ color: 'var(--text-muted)' }}>{wishlist.length} items</span>
            </div>

            {wishlist.length === 0 ? (
                <div className="empty-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border)', padding: '3rem', borderRadius: 'var(--radius)' }}>
                    <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Your wishlist is currently empty.</p>
                    <Link to="/products" className="btn-primary">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <ProductGrid products={wishlist} />
            )}
        </motion.div>
    );
}

export default Wishlist;
