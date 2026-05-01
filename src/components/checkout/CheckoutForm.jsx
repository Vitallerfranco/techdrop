// src/components/checkout/CheckoutForm.jsx
import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../../services/firebase";
import { useCart } from "../../context/CartContext";
import "./CheckoutForm.css";

function CheckoutForm() {
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "" });
  const [ordenId, setOrdenId] = useState(null);
  const [loading, setLoading] = useState(false);
  const { cart, getTotalPrice, clearCart } = useCart();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.nombre || !form.email || !form.telefono) {
      alert("Por favor completá todos los campos.");
      return;
    }
    setLoading(true);
    try {
      const orden = {
        comprador: { nombre: form.nombre, email: form.email, telefono: form.telefono },
        items: cart,
        total: getTotalPrice(),
        fecha: Timestamp.now(),
      };
      const docRef = await addDoc(collection(db, "orders"), orden);
      setOrdenId(docRef.id);
      clearCart();
    } catch (err) {
      alert("Hubo un error al procesar la orden. Intentá de nuevo.");
    }
    setLoading(false);
  };

  if (ordenId) {
    return (
      <div className="checkout-success">
        <div className="success-icon">✓</div>
        <h2>¡Compra confirmada!</h2>
        <p>Tu número de orden es:</p>
        <p className="order-id">{ordenId}</p>
        <p className="success-msg">Guardá este número para hacer seguimiento de tu pedido.</p>
      </div>
    );
  }

  return (
    <div className="checkout-wrapper">
      <h2 className="checkout-title">Finalizar compra</h2>
      <div className="checkout-layout">
        <div className="checkout-form">
          <h3>Tus datos</h3>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={handleChange}
            className="checkout-input"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="checkout-input"
          />
          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            className="checkout-input"
          />
          <button onClick={handleSubmit} disabled={loading} className="confirm-btn">
            {loading ? "Procesando..." : "Confirmar compra"}
          </button>
        </div>
        <div className="checkout-summary">
          <h3>Resumen</h3>
          {cart.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.nombre} x{item.cantidad}</span>
              <span>${(item.precio * item.cantidad).toLocaleString("es-AR")}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>${getTotalPrice().toLocaleString("es-AR")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutForm;
