// src/components/products/ItemDetail.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ItemCount from "./ItemCount";
import "./ItemDetail.css";

function ItemDetail({ producto }) {
  const [agregado, setAgregado] = useState(false);
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleAdd = (cantidad) => {
    addItem(producto, cantidad);
    setAgregado(true);
  };

  return (
    <div className="detail-wrapper">
      <div className="detail-card">
        <img src={producto.imagen} alt={producto.nombre} className="detail-img" />
        <div className="detail-info">
          <span className="detail-category">{producto.categoria}</span>
          <h1 className="detail-name">{producto.nombre}</h1>
          <p className="detail-description">{producto.descripcion}</p>
          <p className="detail-price">${producto.precio.toLocaleString("es-AR")}</p>

          {producto.stock === 0 ? (
            <p className="no-stock">Sin stock disponible</p>
          ) : agregado ? (
            <div className="added-actions">
              <button onClick={() => navigate("/carrito")} className="go-cart-btn">
                Ir al carrito
              </button>
              <button onClick={() => navigate("/")} className="keep-btn">
                Seguir comprando
              </button>
            </div>
          ) : (
            <ItemCount stock={producto.stock} onAdd={handleAdd} />
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
