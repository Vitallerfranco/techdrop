// src/components/cart/CartWidget.jsx
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CartWidget.css";

function CartWidget() {
  const { getTotalItems } = useCart();
  const total = getTotalItems();

  return (
    <Link to="/carrito" className="cart-widget">
      🛒
      {total > 0 && <span className="badge">{total}</span>}
    </Link>
  );
}

export default CartWidget;
