import { motion } from 'framer-motion';

function SkeletonCard() {
    return (
        <motion.div
            className="product-card skeleton-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ padding: '1rem', height: '350px', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
            <div className="skeleton" style={{ height: '200px', width: '100%', borderRadius: 'var(--radius)' }}></div>
            <div className="skeleton" style={{ height: '20px', width: '40%' }}></div>
            <div className="skeleton" style={{ height: '24px', width: '80%' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto' }}>
                <div className="skeleton" style={{ height: '28px', width: '30%' }}></div>
                <div className="skeleton" style={{ height: '40px', width: '40px', borderRadius: '50%' }}></div>
            </div>
        </motion.div>
    );
}

export default SkeletonCard;
