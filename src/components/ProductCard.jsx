function ProductCard({ product, addToCart }) {
  return (
    <div className="card mb-3 shadow-sm">

      <div className="card-body">

        <h5 className="card-title">
          {product.name}
        </h5>

        <p className="card-text">
          Precio: ${product.price}
        </p>

        <button
          className="btn btn-success"
          onClick={() => addToCart(product)}
        >
          Agregar al Carrito
        </button>

      </div>

    </div>
  );
}

export default ProductCard;