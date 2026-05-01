// src/components/products/ItemList.jsx
import Item from "./Item";
import "./ItemList.css";

function ItemList({ productos }) {
  if (productos.length === 0) {
    return <p className="no-products">No hay productos en esta categoría.</p>;
  }

  return (
    <div className="item-grid">
      {productos.map((producto) => (
        <Item key={producto.id} producto={producto} />
      ))}
    </div>
  );
}

export default ItemList;
