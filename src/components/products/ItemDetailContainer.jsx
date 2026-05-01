// src/components/products/ItemDetailContainer.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../services/firebase";
import ItemDetail from "./ItemDetail";
import "./ItemListContainer.css";

function ItemDetailContainer() {
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    const productoRef = doc(db, "products", itemId);
    getDoc(productoRef).then((snapshot) => {
      if (snapshot.exists()) {
        setProducto({ id: snapshot.id, ...snapshot.data() });
      }
      setLoading(false);
    });
  }, [itemId]);

  if (loading) return <div className="loading">Cargando producto...</div>;
  if (!producto) return <div className="loading">Producto no encontrado.</div>;

  return <ItemDetail producto={producto} />;
}

export default ItemDetailContainer;
