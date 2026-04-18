import React, { useState } from "react";
import "../navbar/Nav.css";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../Cartcontext";

const Nav = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const navigate = useNavigate();
  const { totalItems, setIsCartOpen } = useCart();

  const handleLogout = () => {
    const confirm = window.confirm("Siz rostanham log out qilmoqchimisz?");
    if (confirm) {
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
    }
  };

  return (
    <div className="nav-body">
      <nav className="nav">
        <div className="nav-ota1">
          <img src={img2} className="img2" alt="IMG" />
          <NavLink to="/" className="nav-text1">NFT MarketPlace</NavLink>
        </div>

        <div className="nav-ota2">
          <NavLink to="/placemarket" className="nav-ps">Marketplace</NavLink>
          <NavLink to="/TopCreators" className="nav-ps">Rankings</NavLink>
          <NavLink to="/connect-wallet" className="nav-ps">Connect a wallet</NavLink>

          {/* ===== CART BUTTON ===== */}
          <button className="nav-cart-btn" onClick={() => setIsCartOpen(true)}>
            🛒
            {totalItems > 0 && (
              <span className="nav-cart-badge">{totalItems}</span>
            )}
          </button>

          {!user ? (
            <NavLink to="/create" className="nav-btn">
              <img src={img1} className="img1" alt="IMG" />
              <p className="nav-p">Sign Up</p>
            </NavLink>
          ) : (
            <button className="nav-btn2" onClick={handleLogout}>Log out</button>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Nav;