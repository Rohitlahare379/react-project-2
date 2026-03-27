import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getProducts } from '../services/api';
import { useCart } from '../hooks/useCart';
import ProductGrid from '../components/ProductGrid';
import { useWishlist } from '../hooks/useWishlist';
import { FiArrowLeft, FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [similar, setSimilar] = useState([]);

    const [newQuestion, setNewQuestion] = useState('');
    const [hasOrdered, setHasOrdered] = useState(false);
    const [reviewRating, setReviewRating] = useState(0);
    const [reviewComment, setReviewComment] = useState('');
    const [reviewImage, setReviewImage] = useState(null);
    const [reviews, setReviews] = useState([
        { rating: 5, comment: 'Great product, highly recommended!', date: new Date().toLocaleDateString() }
    ]);
    const [questions, setQuestions] = useState([
        { q: 'Does this product come with a warranty?', a: 'Yes, all our products come with a standard 1-year manufacturer warranty protecting against defects.' },
        { q: 'How long does shipping usually take?', a: 'Standard shipping takes 3-5 business days. Expedited shipping is available at checkout.' }
    ]);

    const { cart, addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    useEffect(() => {
        setLoading(true);
        const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
        const ordered = savedOrders.some(o => o.items.some(i => String(i.id) === String(id)));
        setHasOrdered(ordered);

        getProductById(id)
            .then(res => {
                setProduct(res.data);
                getProducts().then(allRes => {
                    setSimilar(allRes.data.filter(p => p.category === res.data.category && p.id !== res.data.id).slice(0, 4));
                });
            })
            .catch(() => toast.error('Failed to load product details'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="details-container">
                <div className="skeleton" style={{ height: '400px', width: '100%', borderRadius: 'var(--radius)' }}></div>
                <div className="info-section">
                    <div className="skeleton" style={{ height: '30px', width: '20%', marginBottom: '1rem' }}></div>
                    <div className="skeleton" style={{ height: '48px', width: '80%', marginBottom: '1rem' }}></div>
                    <div className="skeleton" style={{ height: '24px', width: '40%', marginBottom: '2rem' }}></div>
                    <div className="skeleton" style={{ height: '40px', width: '30%', marginBottom: '2rem' }}></div>
                    <div className="skeleton" style={{ height: '100px', width: '100%', marginBottom: '2rem' }}></div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="skeleton" style={{ height: '56px', width: '180px', borderRadius: 'var(--radius)' }}></div>
                        <div className="skeleton" style={{ height: '56px', width: '56px', borderRadius: '50%' }}></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) return <div className="error-wrapper"><h2>Product Not Found</h2></div>;

    const handleAddToCart = () => {
        addToCart(product);
    };

    const handleAskQuestion = (e) => {
        e.preventDefault();
        if (!newQuestion.trim()) return;
        setQuestions([...questions, { q: newQuestion, a: 'Thanks for asking! Our team will answer this shortly.' }]);
        setNewQuestion('');
        toast.success('Question submitted successfully!');
    };

    const handleWishlist = () => {
        toggleWishlist(product);
        toast.info(isInWishlist(product.id) ? 'Removed from Wishlist' : 'Added to Wishlist');
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewRating || !reviewComment.trim()) {
            toast.error('Please provide a rating and a comment.');
            return;
        }
        const newReview = { rating: reviewRating, comment: reviewComment, image: reviewImage, date: new Date().toLocaleDateString() };
        setReviews([newReview, ...reviews]);
        setReviewRating(0);
        setReviewComment('');
        setReviewImage(null);
        toast.success('Review submitted successfully!');
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setReviewImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="details-wrapper"
        >
            <button onClick={() => navigate(-1)} className="btn-outline" style={{ marginBottom: '2rem' }}>
                <FiArrowLeft /> Back to Products
            </button>

            <div className="details-container">
                <div className="gallery-section">
                    <img src={product.image} alt={product.title} className="gallery-img" />
                </div>

                <div className="info-section">
                    <span className="details-category">{product.category}</span>
                    <h1 className="details-title">{product.title}</h1>

                    <div className="details-rating">
                        <FiStar fill="#f59e0b" color="#f59e0b" />
                        <span>{product.rating?.rate}</span>
                        <span style={{ color: 'var(--text-muted)' }}>({product.rating?.count} reviews)</span>
                    </div>

                    <div className="details-price">${product.price.toFixed(2)}</div>

                    <p className="details-desc">{product.description}</p>

                    <div className="details-actions">
                        <button className="btn-primary btn-lg" onClick={handleAddToCart}>
                            <FiShoppingCart /> Add to Cart
                        </button>
                        <button
                            className={`btn-wishlist ${isInWishlist(product.id) ? 'active' : ''}`}
                            onClick={handleWishlist}
                        >
                            <FiHeart fill={isInWishlist(product.id) ? '#ef4444' : 'none'} />
                        </button>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                        <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
                            <div><strong>Free Shipping</strong><br />On orders over $50</div>
                            <div><strong>Easy Returns</strong><br />30-day money-back guarantee</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Q&A / Review Section Container */}
            <div style={{ display: 'grid', gridTemplateColumns: hasOrdered ? '1fr 1fr' : '1fr', gap: '2rem', marginTop: '4rem' }}>

                {/* Q&A Section */}
                <div className="qna-section" style={{ backgroundColor: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Customer Q&A</h3>

                    <div style={{ marginBottom: '2rem' }}>
                        {questions.map((qa, index) => (
                            <div key={index} style={{ marginBottom: '1.5rem', borderBottom: index < questions.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: index < questions.length - 1 ? '1rem' : '0' }}>
                                <div style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Q: {qa.q}</div>
                                <div style={{ color: 'var(--text-muted)' }}>A: {qa.a}</div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleAskQuestion} style={{ display: 'flex', gap: '1rem', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
                        <input
                            type="text"
                            value={newQuestion}
                            onChange={(e) => setNewQuestion(e.target.value)}
                            placeholder="Ask a question about this product..."
                            style={{ flex: 1, padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-color)', fontSize: '1rem' }}
                        />
                        <button type="submit" className="btn-primary" style={{ padding: '0 2rem', whiteSpace: 'nowrap' }}>
                            Ask Question
                        </button>
                    </form>
                </div>

                {/* Review Section */}
                {hasOrdered && (
                    <div className="review-section" style={{ backgroundColor: 'var(--card-bg)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Write a Review</h3>
                        <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Rating</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <FiStar
                                            key={i}
                                            fill={i < reviewRating ? '#f59e0b' : 'none'}
                                            color="#f59e0b"
                                            size={24}
                                            style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                                            onClick={() => setReviewRating(i + 1)}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Upload Picture (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-color)' }}
                                />
                                {reviewImage && (
                                    <div style={{ marginTop: '1rem', width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                                        <img src={reviewImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Comment</label>
                                <textarea
                                    value={reviewComment}
                                    onChange={(e) => setReviewComment(e.target.value)}
                                    placeholder="What did you like or dislike?"
                                    rows={4}
                                    style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-color)', fontSize: '1rem', resize: 'vertical' }}
                                />
                            </div>

                            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '0.8rem 2rem' }}>
                                Submit Review
                            </button>
                        </form>

                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
                            <h4 style={{ marginBottom: '1rem' }}>Recent Reviews</h4>
                            {reviews.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1, overflowY: 'auto', maxHeight: '400px', paddingRight: '0.5rem' }}>
                                    {reviews.map((r, idx) => (
                                        <div key={idx} style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', gap: '0.2rem' }}>
                                                    {[...Array(5)].map((_, i) => (
                                                        <FiStar key={i} fill={i < r.rating ? '#f59e0b' : 'none'} color="#f59e0b" size={14} />
                                                    ))}
                                                </div>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.date}</span>
                                            </div>
                                            <p style={{ margin: '0.5rem 0', fontSize: '0.95rem' }}>{r.comment}</p>
                                            {r.image && (
                                                <img src={r.image} alt="Review" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', marginTop: '0.5rem' }} />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </div>

            {/* Similar Products */}
            {similar.length > 0 && (
                <div className="similar-products" style={{ marginTop: '4rem' }}>
                    <div className="section-title">
                        <h2>Similar Products</h2>
                    </div>
                    <ProductGrid products={similar} />
                </div>
            )}
        </motion.div>
    );
}

export default ProductDetails;
