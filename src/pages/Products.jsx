import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';
import Filters from '../components/Filters';
import { motion } from 'framer-motion';

function Products() {
  const { products, categories, loading, error } = useProducts();

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All Products';
  const initialSort = searchParams.get('sort') || 'newest';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState(initialSort);

  useEffect(() => {
    const currentParams = new URLSearchParams(location.search);
    const querySearch = currentParams.get('search');
    const queryCategory = currentParams.get('category');
    const querySort = currentParams.get('sort');

    setSearchTerm(querySearch || '');
    setSelectedCategory(queryCategory || 'All Products');
    setSortBy(querySort || 'newest');
  }, [location.search]);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'All Products') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search term
    if (debouncedSearchTerm) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
    }

    // Filter by price range
    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(str =>
        str === '1000+' ? 1000 : Number(str)
      );

      result = result.filter(p => {
        if (selectedPriceRange === '1000+') return p.price >= 1000;
        return p.price >= min && p.price <= max;
      });
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'newest':
      default:
        // Mocking newest by keeping original order or id descending
        result.sort((a, b) => b.id - a.id);
        break;
    }

    return result;
  }, [products, debouncedSearchTerm, selectedCategory, selectedPriceRange, sortBy]);

  if (error) {
    return <div className="error-wrapper"><h2>Something went wrong</h2><p>{error}</p></div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedPriceRange={selectedPriceRange}
        onSelectPriceRange={setSelectedPriceRange}
      />

      <div className="main-view">
        <div className="header-actions" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {/* Feature 7 - Tabs for Category Navigation */}
        <div className="tabs-container">
          {categories.map(cat => (
            <button
              key={cat}
              className={`tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <ProductGrid products={filteredAndSortedProducts} />
        )}
      </div>
    </motion.div>
  );
}

export default Products;