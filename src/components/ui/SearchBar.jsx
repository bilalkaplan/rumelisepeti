import { FiSearch, FiX } from 'react-icons/fi';
import Button from './Button';

function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Yemek, burger veya pizza ara...',
  showButton = false,
}) {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleFormSubmit} role="search">
      <FiSearch className="search-icon" size={18} aria-hidden="true" />
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={() => onChange('')}
          aria-label="Aramayı temizle"
        >
          <FiX size={16} />
        </button>
      )}
      {showButton && (
        <Button type="submit" size="sm">
          Ara
        </Button>
      )}
    </form>
  );
}

export default SearchBar;
