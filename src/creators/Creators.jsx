import React, { useEffect, useState } from "react";
import "./Creators.css";
import { NavLink } from "react-router-dom";
import NFTModal from "../Nftdetailmodal";

export default function Creators() {
  const [creators, setCreators] = useState([]);
  const [selectedNft, setSelectedNft] = useState(null);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=12")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.results.map((user, index) => ({
          id: index + 1,
          name: user.name.first + " " + user.name.last,
          username: "@" + user.login.username,
          avatar: user.picture.medium,
          sales: (Math.random() * 50).toFixed(2) + " ETH",
          price: (Math.random() * 3 + 0.5).toFixed(2),
          highestBid: (Math.random() * 0.8 + 0.1).toFixed(2),
        }));
        setCreators(mapped);
      });
  }, []);

  const handleCreatorClick = (item) => {
    setSelectedNft({
      id: item.id,
      name: `${item.name}'s Featured NFT`,
      title: `${item.name}'s Featured NFT`,
      image: item.avatar,
      img: item.avatar,
      creator: item.name,
      author: item.name,
      price: item.price,
      highestBid: item.highestBid,
      source: "Top Creators",
    });
  };

  return (
    <section className="creators">
      <div className="creators__header">
        <div>
          <h2 className="creators__title">Top Creators</h2>
          <p className="creators__subtitle">
            Checkout Top Rated Creators On The NFT Marketplace
          </p>
        </div>
        <NavLink className="creators__btn" to="/TopCreators">
          View Rankings
        </NavLink>
      </div>

      <div className="creators__grid">
        {creators.map((item) => (
          <NavLink
            to={`/anima/${item.id}`}
            state={{ avatar: item.avatar, name: item.name }}
            key={item.id}
            style={{ textDecoration: "none", color: "white" }}
          >
            <div
              className="creators__card"
              onClick={(e) => {
                // Allow navigation to artist page — remove if you want modal instead
              }}
            >
              <span className="creators__rank">{item.id}</span>
              <img src={item.avatar} alt={item.name} className="creators__avatar" />
              <h3 className="creators__name">{item.name}</h3>
              <p className="creators__sales">
                <span className="creators__sales-label">Total Sales:</span> {item.sales}
              </p>
            </div>
          </NavLink>
        ))}
      </div>

      {selectedNft && (
        <NFTModal nft={selectedNft} onClose={() => setSelectedNft(null)} />
      )}
    </section>
  );
}