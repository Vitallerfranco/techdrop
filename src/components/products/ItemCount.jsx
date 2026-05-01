// src/components/products/ItemCount.jsx
import { useState } from "react";
import "./ItemCount.css";

function ItemCount({ stock, onAdd }) {
  const [cantidad, setCantidad] = useState(1);

  const incrementar = () => {
    if (cantidad < stock) setCantidad(cantidad + 1);
  };

  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  return (
    <div className="item-count">
      <div className="count-controls">
        <button onClick={decrementar} className="count-btn">−</button>
        <span className="count-value">{cantidad}</span>
        <button onClick={incrementar} className="count-btn">+</button>
      </div>
      <p className="stock-info">Stock disponible: {stock} unidades</p>
      <button onClick={() => onAdd(cantidad)} className="add-btn">
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
