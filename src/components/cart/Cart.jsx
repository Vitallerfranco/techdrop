// src/components/cart/Cart.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, removeItem, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <p>Tu carrito está vacío.</p>
        <Link to="/" className="back-link">Ver productos</Link>
      </div>
    );
  }

  return (
    <div className="cart-wrapper">
      <h2 className="cart-title">Tu carrito</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.imagen} alt={item.nombre} className="cart-item-img" />
            <div className="cart-item-info">
              <p className="cart-item-name">{item.nombre}</p>
              <p className="cart-item-qty">Cantidad: {item.cantidad}</p>
              <p className="cart-item-subtotal">
                ${(item.precio * item.cantidad).toLocaleString("es-AR")}
              </p>
            </div>
            <button onClick={() => removeItem(item.id)} className="remove-btn">✕</button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <p className="cart-total">Total: ${getTotalPrice().toLocaleString("es-AR")}</p>
        <div className="cart-actions">
          <button onClick={clearCart} className="clear-btn">Vaciar carrito</button>
          <button onClick={() => navigate("/checkout")} className="checkout-btn">Finalizar compra</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
