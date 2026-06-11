function ProductCard({
  product,
  onDetail,
  onAddCart,
}) {
  return (
    <div className="product-card">
      <span className="discount">
        -20%
      </span>

      <img
        src={product.image}
        alt={product.title}
      />

      <h4>{product.title}</h4>

      <div className="price">
        ${product.price}
      </div>

      <div className="rating">
        ⭐ {product.rating.rate}
      </div>

      <div className="btn-group">
        <button
          onClick={() =>
            onDetail(product)
          }
        >
          Detail
        </button>

        <button
          onClick={() =>
            onAddCart(product)
          }
        >
          + Keranjang
        </button>
      </div>
    </div>
  );
}

export default ProductCard;