// src/components/products/Item.jsx
import { Link } from "react-router-dom";
import "./Item.css";

function Item({ producto }) {
  return (
    <div className="item-card">
      <img src={producto.imagen} alt={producto.nombre} className="item-img" />
      <div className="item-info">
        <h3 className="item-name">{producto.nombre}</h3>
        <p className="item-price">${producto.precio.toLocaleString("es-AR")}</p>
        <Link to={`/producto/${producto.id}`} className="item-btn">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

export default Item;
