function Sidebar({
  categories,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="sidebar">
      <h3>Kategori</h3>

      <button
        onClick={() => setCategory("all")}
      >
        Semua
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}

      <h3>Sort Harga</h3>

      <select
        value={sort}
        onChange={(e) =>
          setSort(e.target.value)
        }
      >
        <option value="">
          Default
        </option>

        <option value="asc">
          Murah → Mahal
        </option>

        <option value="desc">
          Mahal → Murah
        </option>
      </select>
    </div>
  );
}

export default Sidebar;