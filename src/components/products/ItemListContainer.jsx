// src/components/products/ItemListContainer.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../services/firebase";
import ItemList from "./ItemList";
import "./ItemListContainer.css";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const productosRef = collection(db, "products");
    const consulta = categoryId
      ? query(productosRef, where("categoria", "==", categoryId))
      : productosRef;

    getDocs(consulta).then((snapshot) => {
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProductos(lista);
      setLoading(false);
    });
  }, [categoryId]);

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div className="list-container">
      <h2 className="list-title">
        {categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : "Todos los productos"}
      </h2>
      <ItemList productos={productos} />
    </div>
  );
}

export default ItemListContainer;
