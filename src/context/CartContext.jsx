// src/context/CartContext.jsx
import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (producto, cantidad) => {
    const existe = cart.find((item) => item.id === producto.id);
    if (existe) {
      setCart(
        cart.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        )
      );
    } else {
      setCart([...cart, { ...producto, cantidad }]);
    }
  };

  const removeItem = (id) => setCart(cart.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const getTotalItems = () => cart.reduce((acc, item) => acc + item.cantidad, 0);
  const getTotalPrice = () =>
    cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, clearCart, getTotalItems, getTotalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
