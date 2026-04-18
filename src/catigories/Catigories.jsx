import React from "react";
import "./Catigories.css";
import rasm1 from "../assets/img7.png";
import rasm2 from "../assets/img8.png";
import rasm3 from "../assets/img9.png";
import rasm4 from "../assets/img10.png";
import rasm5 from "../assets/img11.png";
import rasm6 from "../assets/img12.png";
import rasm7 from "../assets/img13.png";
import rasm8 from "../assets/img14.png";
import { useNavigate } from "react-router-dom";

const Catigories = () => {
  const navigate = useNavigate();

  const categoriesData = [
    { id: 1, title: "Art",            img: rasm1 },
    { id: 2, title: "Collectibles",   img: rasm2 },
    { id: 3, title: "Music",          img: rasm3 },
    { id: 4, title: "Photography",    img: rasm4 },
    { id: 5, title: "Video",          img: rasm5 },
    { id: 6, title: "Utility",        img: rasm6 },
    { id: 7, title: "Sport",          img: rasm7 },
    { id: 8, title: "Virtual Worlds", img: rasm8 },
    { id: 9, title: "Music",          img: rasm3 },
  ];

  return (
    <div>
      <div className="wrapper">
        <h2 className="title">Browse Categories</h2>

        <div className="categories">
          {categoriesData.map((item) => (
            <div
              className="card"
              key={item.id}
              onClick={() => navigate("/placemarket")}
              style={{ cursor: "pointer" }}
            >
              <div className="card-img">
                <img src={item.img} className="data-img" alt={item.title} />
                <div className="overlay"></div>
                <div className="icon">{item.icon}</div>
              </div>
              <div
                className="card-title"
                style={{ fontSize: "28px", textDecoration: "none" }}
              >
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catigories;