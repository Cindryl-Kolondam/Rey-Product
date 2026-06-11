function ProductModal({
  product,
  onClose,
}) {
  if (!product) return null;

  return (
    <div className="modal-bg">
      <div className="modal">
        <button
          className="close"
          onClick={onClose}
        >
          X
        </button>

        <img
          src={product.image}
          alt={product.title}
        />

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>${product.price}</h3>

        <p>
          Kategori:
          {product.category}
        </p>

        <p>
          Rating:
          {product.rating.rate}
        </p>
      </div>
    </div>
  );
}

export default ProductModal;