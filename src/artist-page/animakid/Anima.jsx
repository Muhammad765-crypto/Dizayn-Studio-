import React, { useState } from "react";
import "./anima.css";
import animaImg from "../../assets/Image PlaceHolder 2.png";
import { useLocation } from "react-router-dom";
import icons2 from "../../assets/icons2.png";
import copy from "../../assets/copy.png";
import plus from "../../assets/Plus.png";
import data1 from "../../assets/Image PlaceHolder (9).png";
import data2 from "../../assets/Image PlaceHolder (1).png";
import data3 from "../../assets/Image PlaceHolder (2).png";
import data4 from "../../assets/Image PlaceHolder (3).png";
import data5 from "../../assets/Image PlaceHolder (4).png";
import data6 from "../../assets/Image PlaceHolder (5).png";
import data7 from "../../assets/Image PlaceHolder (6).png";
import data8 from "../../assets/Image PlaceHolder (7).png";
import data9 from "../../assets/Image PlaceHolder (8).png";
import NFTDetailModal from "../../Nftdetailmodal";

const Anima = () => {
  const { state } = useLocation();
  const [selectedNft, setSelectedNft] = useState(null);

  const data = [
    { id: 1, name: "Distant Galaxy",          image: data1, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 2, name: "Life On Edena",            image: data2, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 3, name: "AstroFiction",             image: data3, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 4, name: "CryptoCity",               image: data4, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 5, name: "ColorfulDog 0524",         image: data5, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 6, name: "Space Tales",              image: data6, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 7, name: "Cherry Blossom Girl 037",  image: data7, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 8, name: "Dancing Robots 0987",      image: data8, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
    { id: 9, name: "IceCream Ape",             image: data9, price: "1.63", highestBid: "0.33", author: state?.name || "Animakid", authorInitial: "A" },
  ];

  return (
    <div>
      <img src={animaImg} className="imgAnima" alt="" />
      <img src={state?.avatar} className="avatar" alt="" />
      <h2 className="anima-text">{state?.name}</h2>

      <div className="disc-bola2">
        <div className="dis-bola2">
          <h1 className="dis-bola-text">250k+</h1>
          <p className="dis-bola-p">Volume</p>
        </div>
        <div className="dis-bola2">
          <h1 className="dis-bola-text">50+</h1>
          <p className="dis-bola-p">NFTs Sold</p>
        </div>
        <div className="dis-bola2">
          <h1 className="dis-bola-text">3000+</h1>
          <p className="dis-bola-p">Followers</p>
        </div>
      </div>

      <p className="bio">Bio</p>
      <p className="THE">The internet's friendliest designer kid.</p>
      <p className="link">Links</p>
      <img src={icons2} className="icons2" alt="" />

      <button className="anima-btn1">
        <img src={copy} className="copy" alt="" />
        <p>0xc0E3...B79C</p>
      </button>
      <button className="anima-btn2">
        <img src={plus} className="plus" alt="" />
        <p>Follow</p>
      </button>

      <hr />

      <div className="bolim">
        <h1>Created</h1>
        <h1>Owned</h1>
        <h1>Collection</h1>
      </div>

      <div className="anima-gird">
        {data.map((item) => (
          <div
            key={item.id}
            className="anima-card"
            onClick={() => setSelectedNft(item)}
            style={{ cursor: "pointer" }}
          >
            <img src={item.image} alt={item.name} className="anima-card-img" />
            <div className="anima-card-info">
              <div className="anima-card-top">
                <h3 className="anima-card-name">{item.name}</h3>
              </div>
              <div className="nik">
                <img src={state?.avatar} alt="" className="anima-card-avatar" />
                <p className="anima-name">{state?.name}</p>
              </div>
              <div className="anima-card-prices">
                <div>
                  <p className="anima-price-label">Price</p>
                  <p className="anima-price-value">{item.price} ETH</p>
                </div>
                <div>
                  <p className="anima-price-label">Highest Bid</p>
                  <p className="anima-price-value">{item.highestBid} wETH</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedNft && (
        <NFTDetailModal nft={selectedNft} onClose={() => setSelectedNft(null)} />
      )}
    </div>
  );
};

export default Anima;