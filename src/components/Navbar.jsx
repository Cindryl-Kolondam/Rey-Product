import { FaShoppingCart } from "react-icons/fa";

function Navbar({ search, setSearch, cart }) {
  return (
    <header className="navbar">
      <h1>🛍 ReyProduct(RP)</h1>

      <input
        type="text"
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cart">
        <FaShoppingCart />
        <span>{cart.length}</span>
      </div>
    </header>
  );
}

export default Navbar;