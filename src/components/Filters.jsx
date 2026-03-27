function Filters({ categories, selectedCategory, onSelectCategory, selectedPriceRange, onSelectPriceRange }) {
    const priceRanges = [
        { label: 'All', value: 'all' },
        { label: '$0 - $100', value: '0-100' },
        { label: '$100 - $500', value: '100-500' },
        { label: '$500 - $1000', value: '500-1000' },
        { label: '$1000+', value: '1000+' }
    ];

    return (
        <div className="sidebar">
            {/* Category Filter */}
            <div className="filter-section">
                <h3 className="filter-title">Categories</h3>
                <div className="checkbox-group">
                    {categories.map((cat) => (
                        <label key={cat} className="checkbox-label">
                            <input
                                type="radio"
                                name="category"
                                checked={selectedCategory === cat}
                                onChange={() => onSelectCategory(cat)}
                            />
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Filter */}
            <div className="filter-section">
                <h3 className="filter-title">Price Range</h3>
                <div className="checkbox-group">
                    {priceRanges.map((range) => (
                        <label key={range.value} className="checkbox-label">
                            <input
                                type="radio"
                                name="price"
                                checked={selectedPriceRange === range.value}
                                onChange={() => onSelectPriceRange(range.value)}
                            />
                            {range.label}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Filters;
