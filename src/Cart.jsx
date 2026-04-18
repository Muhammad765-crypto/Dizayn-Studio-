import React from "react";
import { useCart } from "./Cartcontext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 Shopping cart ({totalItems})</h2>
          <button className="cart-close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Cart is empty.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item, i) => (
                <div className="cart-item" key={i}>
                  <div className="cart-item-avatar">{item.authorInitial || item.initials || "?"}</div>
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">{item.price} ETH × {item.quantity}</p>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(item.id, item.name)}>✕</button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>All:</span>
                <strong>{totalPrice.toFixed(3)} ETH</strong>
              </div>
              <button className="cart-checkout-btn">Buy</button>
              <button className="cart-clear-btn" onClick={clearCart}>Clear</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;