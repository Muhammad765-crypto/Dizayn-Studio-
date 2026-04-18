import React, { useState } from "react";
import { useCart } from "./Cartcontext";
import "./NFTDetailModal.css";

const NFTDetailModal = ({ nft, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!nft) return null;

  const handleAdd = () => {
    addToCart({ ...nft, quantity });
    onClose();
  };

  const inc = () => setQuantity((q) => q + 1);
  const dec = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const total = (parseFloat(nft.price) * quantity).toFixed(2);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-content">
          <div className="modal-img-wrap">
            {nft.image ? (
              <img src={nft.image} alt={nft.name} className="modal-img" />
            ) : (
              <div className="modal-img-placeholder">🖼</div>
            )}
          </div>

          <div className="modal-info">
            <h2 className="modal-title">{nft.name}</h2>

            <div className="modal-author">
              <div className="modal-avatar">{nft.authorInitial || nft.initials || "?"}</div>
              <span>@{nft.author || nft.creator || "Unknown"}</span>
            </div>

            <p className="modal-desc">
              This is a unique digital collectible NFT on the blockchain. Own it, trade it, or hold it — the choice is yours.
            </p>

            <div className="modal-prices">
              <div className="modal-price-item">
                <span className="modal-label">Price</span>
                <span className="modal-val eth">{nft.price} ETH</span>
              </div>
              <div className="modal-price-item">
                <span className="modal-label">Highest Bid</span>
                <span className="modal-val weth">{nft.highestBid || nft.HighestBid} wETH</span>
              </div>
            </div>

            <div className="modal-qty-row">
              <span className="modal-label">Quantity</span>
              <div className="modal-qty">
                <button className="qty-btn" onClick={dec}>−</button>
                <span className="qty-val">{quantity}</span>
                <button className="qty-btn" onClick={inc}>+</button>
              </div>
            </div>

            <div className="modal-total">
              All: <strong>{total} ETH</strong>
            </div>

            <button className="modal-buy-btn" onClick={handleAdd}>
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTDetailModal;