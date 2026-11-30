function Cart({ cart }) {
  const total = cart.reduce(
    (acc, item) => acc + item.price,
    0
  );

  return (
    <div className="card p-3 mb-4">

      <h3>
        Carrito de Compras
      </h3>

      <p>
        Productos agregados: {cart.length}
      </p>

      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <>
          <ul className="list-group mb-3">

            {cart.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
              >
                <span>{item.name}</span>
                <span>${item.price}</span>
              </li>
            ))}

          </ul>

          <h5>
            Total: ${total}
          </h5>
        </>
      )}

    </div>
  );
}

export default Cart;