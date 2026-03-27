import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiShoppingBag, FiUser, FiSearch } from 'react-icons/fi';

function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [navSearch, setNavSearch] = useState('');

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch('');
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <FiShoppingBag />
        LuxeStore
      </Link>

      <div className="nav-links">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/products" className="nav-link">Products</NavLink>
      </div>

      <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--radius)', padding: '0.4rem 0.8rem', border: '1px solid var(--border)' }}>
        <input
          type="text"
          placeholder="Search items..."
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', outline: 'none', width: '200px' }}
        />
        <button type="submit" style={{ color: 'var(--text-muted)' }}><FiSearch /></button>
      </form>

      <div className="nav-icons">
        <Link to="/wishlist" className="icon-btn">
          <FiHeart />
          {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </Link>

        <Link to="/orders" className="icon-btn" title="My Orders">
          <FiUser />
        </Link>

        <Link to="/cart" className="icon-btn">
          <FiShoppingCart />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;