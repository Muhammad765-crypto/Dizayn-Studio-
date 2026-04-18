import { useState } from "react";
import "./NFTDiscover.css";
import { NavLink } from "react-router-dom";
import NFTDetailModal from "../Nftdetailmodal";

const nftData = [
  { id: 1, image: "/ras1.png", name: "Distant Galaxy",  author: "MoonDancer", authorInitial: "M", price: "1.63", highestBid: "0.33" },
  { id: 2, image: "/ras2.png", name: "Life On Edena",   author: "NebulaKid",  authorInitial: "N", price: "1.63", highestBid: "0.33" },
  { id: 3, image: "/ras3.png", name: "AstroFiction",    author: "Spaceone",   authorInitial: "S", price: "1.63", highestBid: "0.33" },
];

function NFTCard({ card, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="discover-card" onClick={() => onClick(card)} style={{ cursor: "pointer" }}>
      {!imgError ? (
        <img src={card.image} alt={card.name} onError={() => setImgError(true)} />
      ) : (
        <div className="discover-img-error">
          🖼
          <p>{card.image.split("/").pop()}</p>
        </div>
      )}
      <div className="discover-card-body">
        <div className="discover-title">{card.name}</div>
        <div className="discover-author">
          <div className="discover-avatar">{card.authorInitial}</div>
          <span className="discover-author-name">{card.author}</span>
        </div>
        <div className="discover-prices">
          <div>
            <div className="discover-label">Price</div>
            <div className="discover-value">{card.price} ETH</div>
          </div>
          <div>
            <div className="discover-label">Highest Bid</div>
            <div className="discover-value">{card.highestBid} wETH</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NFTDiscover() {
  const [selectedNft, setSelectedNft] = useState(null);

  return (
    <section className="discover-section">
      <h2 className="discover-heading">Discover More NFTs</h2>
      <p className="discover-subtext">Explore New Trending NFTs</p>
      <NavLink to="/placemarket" className="buttonlifahgjhk">See All</NavLink>
      <br /><br /><br /><br /><br />

      <div className="discover-grid">
        {nftData.map((card) => (
          <NFTCard key={card.id} card={card} onClick={setSelectedNft} />
        ))}
      </div>

      {selectedNft && (
        <NFTDetailModal nft={selectedNft} onClose={() => setSelectedNft(null)} />
      )}
    </section>
  );
}