import { useState } from "react";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

function ProductList({ onLogout }) {

  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Notebook Lenovo",
      price: 450000
    },
    {
      id: 2,
      name: "Mouse Logitech",
      price: 15000
    },
    {
      id: 3,
      name: "Teclado Gamer",
      price: 35000
    },
    {
      id: 4,
      name: "Monitor Samsung",
      price: 180000
    },
    {
      id: 5,
      name: "Audífonos Bluetooth",
      price: 45000
    }
  ];

  const addToCart = (product) => {

    setCart([
      ...cart,
      product
    ]);

  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Lista de Productos
        </h2>

        <button
          className="btn btn-danger"
          onClick={onLogout}
        >
          Cerrar Sesión
        </button>

      </div>

      <Cart cart={cart} />

      <div className="row">

        {products.map((product) => (

          <div
            className="col-md-4"
            key={product.id}
          >
            <ProductCard
              product={product}
              addToCart={addToCart}
            />
          </div>

        ))}

      </div>

    </div>
  );
}

export default ProductList;