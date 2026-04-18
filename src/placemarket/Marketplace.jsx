import React, { useState } from "react";
import "./Marketplace.css";
import NFTDetailModal from "../Nftdetailmodal";

const NFT_DATA = [
  { id: 1, name: "Magic Mushroom 0325", author: "Shreseje", authorInitial: "SH", price: "1.02", highestBid: "0.33", image: "rasm1.png", category: "nfts" },
  { id: 2, name: "Happy Robot 032", author: "BeKind2Robots", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm2.png", category: "collections" },
  { id: 3, name: "Happy Robot 024", author: "BeKind2Robots", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm3.png", category: "collections" },
  { id: 4, name: "Designer Bear", author: "Mr Fox", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm4.png", category: "collections" },
  { id: 5, name: "Colorful Dog 0356", author: "Keepitreal", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm5.png", category: "collections" },
  { id: 6, name: "Dancing Robot 0312", author: "Robotica", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm6.png", category: "collections" },
  { id: 7, name: "Cherry Blossom Girl 035", author: "MoonDancer", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm7.png", category: "collections" },
  { id: 8, name: "Space Travel", author: "NebulaKid", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm8.png", category: "collections" },
  { id: 9, name: "Sunset Dimension", author: "Animakid", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm9.png", category: "collections" },
  { id: 10, name: "Desert Walk", author: "Catch 22", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm10.png", category: "collections" },
  { id: 11, name: "IceCream Ape 0324", author: "Ice Ape Club", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm11.png", category: "collections" },
  { id: 12, name: "Colorful Dog 0344", author: "PuppyPower", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm12.png", category: "collections" },
];

const COLLECTIONS = [
  { id: 5, name: "Magic Mushroom 0325", author: "Shreseje", authorInitial: "SH", price: "1.02", highestBid: "0.33", image: "rasm5.png", category: "nfts" },
  { id: 1, name: "Happy Robot 032", author: "BeKind2Robots", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm7.png", category: "collections" },
  { id: 8, name: "Happy Robot 024", author: "BeKind2Robots", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm9.png", category: "collections" },
  { id: 4, name: "Designer Bear", author: "Mr Fox", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "ras1.png", category: "collections" },
  { id: 9, name: "Designer Bear", author: "Mr Fox", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm4.png", category: "collections" },
  { id: 2, name: "Colorful Dog 0356", author: "Keepitreal", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm1.png", category: "collections" },
  { id: 3, name: "Dancing Robot 0312", author: "Robotica", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm6.png", category: "collections" },
  { id: 10, name: "Cherry Blossom Girl 035", author: "MoonDancer", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm2.png", category: "collections" },
  { id: 6, name: "Space Travel", author: "NebulaKid", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm8.png", category: "collections" },
  { id: 7, name: "Sunset Dimension", author: "Animakid", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm3.png", category: "collections" },
  { id: 11, name: "Desert Walk", author: "Catch 22", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm10.png", category: "collections" },
  { id: 12, name: "Colorful Dog 0344", author: "PuppyPower", authorInitial: "RR", price: "1.63", highestBid: "0.33", image: "rasm12.png", category: "collections" },
];

function NFTCard({ nft, onClick }) {
  return (
    <div className="nft-card" onClick={() => onClick(nft)} style={{ cursor: "pointer" }}>
      <div className="card-img-wrap">
        <img src={nft.image} alt={nft.name} />
        <div className="card-overlay" />
      </div>
      <div className="card-body">
        <div className="card-title">{nft.name}</div>
        <div className="card-creator">
          <div className="creator-avatar">{nft.authorInitial}</div>
          <span className="creator-name">@{nft.author}</span>
        </div>
        <div className="card-stats">
          <div className="stat-group">
            <span className="stat-label">Price</span>
            <span className="stat-value eth">{nft.price} ETH</span>
          </div>
          <div className="stat-group" style={{ textAlign: "right" }}>
            <span className="stat-label">Highest Bid</span>
            <span className="stat-value weth">{nft.highestBid} wETH</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState("nfts");
  const [search, setSearch] = useState("");
  const [selectedNft, setSelectedNft] = useState(null);

  const allItems = activeTab === "nfts" ? NFT_DATA : COLLECTIONS;
  const filtered = allItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="market-text">Browse Marketplace</h1>
      <p className="market-p1">Browse through more than 50k NFTs on the NFT Marketplace.</p>

      <div className="hero">
        <input
          type="text"
          placeholder="Search your favourite NFTs"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="market-input"
        />
      </div>

      <hr className="hrhr" />

      <div className="tabs">
        <button className="market-btn1" onClick={() => setActiveTab("nfts")}>
          NFTs ({NFT_DATA.length})
        </button>
        <button className="market-btn1" onClick={() => setActiveTab("collections")}>
          Collections ({COLLECTIONS.length})
        </button>
      </div>

      <div className="grid-section">
        {filtered.length > 0 ? (
          <div className="nft-grid">
            {filtered.map((nft) => (
              <NFTCard key={nft.id + nft.name} nft={nft} onClick={setSelectedNft} />
            ))}
          </div>
        ) : (
          <p style={{ color: "#aaa", padding: "40px", textAlign: "center" }}>
            Nothing found 🔍
          </p>
        )}
      </div>

      {selectedNft && (
        <NFTDetailModal nft={selectedNft} onClose={() => setSelectedNft(null)} />
      )}
    </div>
  );
};

export default Marketplace;