import { FiSearch } from 'react-icons/fi';

function SearchBar({ value, onChange }) {
    return (
        <div className="input-group">
            <FiSearch className="search-icon" />
            <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
