function CategoryFilter({ categories, activeCategory, onSelect, counts }) {
  return (
    <aside className="category-sidebar" aria-label="Kategori filtresi">
      <h3>Kategoriler</h3>
      <div className="category-filter-list">
        <button
          type="button"
          className={`category-filter-btn ${activeCategory === 'Tümü' ? 'active' : ''}`}
          onClick={() => onSelect('Tümü')}
        >
          <span>Tümü</span>
          <span className="category-count">{counts.all}</span>
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onSelect(category)}
          >
            <span>{category}</span>
            <span className="category-count">{counts[category] || 0}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default CategoryFilter;
