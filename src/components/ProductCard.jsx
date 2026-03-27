import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';

function ProductCard({ product }) {
  const { cart, addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      toast.info('Added to Wishlist');
    } else {
      toast.info('Removed from Wishlist');
    }
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <button
        className={`wishlist-btn-corner ${isInWishlist(product.id) ? 'active' : ''}`}
        onClick={handleWishlist}
        aria-label="Add to Wishlist"
      >
        <FiHeart fill={isInWishlist(product.id) ? '#ef4444' : 'none'} color={isInWishlist(product.id) ? '#ef4444' : 'currentColor'} />
      </button>

      <div className="card-img-container">
        <img src={product.image} alt={product.title} className="card-img" loading="lazy" />
      </div>

      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h3 className="card-title">{product.title}</h3>

        <div className="card-rating">
          <FiStar className="star-icon" fill="currentColor" />
          <span>{product.rating?.rate} ({product.rating?.count})</span>
        </div>

        <div className="card-footer">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <button className="add-cart-btn" onClick={handleAddToCart} aria-label="Add to Cart">
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;