import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (nft) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === nft.id && i.name === nft.name);
      if (existing) {
        return prev.map((i) =>
          i.id === nft.id && i.name === nft.name
            ? { ...i, quantity: i.quantity + nft.quantity }
            : i
        );
      }
      return [...prev, { ...nft }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id, name) => {
    setCartItems((prev) => prev.filter((i) => !(i.id === id && i.name === name)));
  };

  const clearCart = () => setCartItems([]);

  const totalItems = cartItems.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cartItems.reduce(
    (s, i) => s + parseFloat(i.price) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};