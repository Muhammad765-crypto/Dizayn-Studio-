import React from "react";
import "./Market.css";
import markImg1 from "../assets/market-img.png";
import globus from "../assets/globe.png";
import strelka from "../assets/strelkaOngtomon.png";
import hayvonData1 from "../assets/tulki.png";
import hayvonData2 from "../assets/it.png";
import hayvonData3 from "../assets/ayiq.png";
import hayvonData4 from "../assets/robot 1.png";
import hayvonData5 from "../assets/robot 2.png";
import hayvonData6 from "../assets/robot 3.png";
import hayvonData7 from "../assets/robot 4.png";
import hayvonData8 from "../assets/robot 5.png";
import hayvonData9 from "../assets/korshapale.png";
import hayvonData10 from "../assets/orbitian.png";
import { NavLink } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const Market = () => {
  const [timerActive, setTimerActive] = useState(false);
  const [time, setTime] = useState({ hours: 59, minutes: 59, seconds: 59 });
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!timerActive) return;
  
    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
  
        if (hours === 0 && minutes === 0 && seconds === 0) {
          clearInterval(intervalRef.current);
          setTimerActive(false);
          return prev;
        }
  
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          seconds = 59;
          minutes--;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours--;
        }
  
        return { hours, minutes, seconds };
      });
    }, 1000);
  
    return () => clearInterval(intervalRef.current);
  }, [timerActive]);

  const hayvonData = [
    {
      id: "1",
      name: "Foxy Life",
      img: hayvonData1,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "2",
      name: "Cat from future",
      img: hayvonData9,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "3",
      name: "Designer Bear",
      img: hayvonData3,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "4",
      name: "Dancing Robot 0375",
      img: hayvonData4,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "5",
      name: "Dancing Robot 0356",
      img: hayvonData5,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "6",
      name: "Dancing Robot 0321",
      img: hayvonData6,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "7",
      name: "Dancing Robot 0512",
      img: hayvonData7,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "8",
      name: "Dancing Robot 0024",
      img: hayvonData8,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
    {
      id: "9",
      name: "Dancing Robot 0304",
      img: hayvonData5,
      title: "Orbitian",
      rasm: hayvonData10,
      price: "1.63 ETH",
      highestBid: "0.33 wETH",
    },
  ];

  return (
    <div>
      <img src={markImg1} className="mark-img" alt="" />

      <section>
        <div className="sec-ota1">
          <div className="sec-bola1">
            <h1 className="sec-text1">The Orbitians</h1>
            <p className="sec-p1">Minted on Sep 30, 2022</p>

            <p className="sec-p2">Created By</p>

            <p className="sec-p3">Orbitian</p>

            <p className="sec-p4">Description</p>

            <p className="sec-p5">
              The Orbitians is a collection of 10,000 unique NFTs on the
              Ethereum blockchain,
            </p>

            <p className="span">
              There are all sorts of beings in the NFT Universe. The most
              advanced and friendly of the bunch are Orbitians.
            </p>

            <p className="span2">
              They live in a metal space machines, high up in the sky and only
              have one foot on Earth. These Orbitians are a peaceful race, but
              they have been at war with a group of invaders for many
              generations. The invaders are called Upside-Downs, because of
              their inverted bodies that live on the ground, yet do not know any
              other way to be. Upside-Downs believe that they will be able to
              win this war if they could only get an eye into Orbitian
              territory, so they've taken to make human beings their target.
            </p>

            <p className="sec-p6">Details</p>

            <div className="navara">
              <img src={globus} className="globus" alt="" />
              <p className="sec-p7">View on Etherscan</p>
            </div>
            <div className="navara">
              <img src={globus} className="globus" alt="" />
              <p className="sec-p7">View Original</p>
            </div>

            <p className="sec-p8">Tags</p>

            <div className="navara2">
              <button>Animation</button>
              <button>illustration</button>
              <button>moon</button>
              <button>moon</button>
            </div>
          </div>

          <div className="sec-bola2">
            <div className="sec-bola3">
              <p className="sec-p9">Auction ends in:</p>

              <div className="navarani-otasi">
                <div className="navara3">
                  <h1>{String(time.hours).padStart(2, "0")}</h1>
                  <p>Hours</p>
                </div>

                <p className="boluv">:</p>

                <div className="navara4">
                  <h1>{String(time.minutes).padStart(2, "0")}</h1>
                  <p>Minutes</p>
                </div>

                <p className="boluv">:</p>

                <div className="navara5">
                  <h1>{String(time.seconds).padStart(2, "0")}</h1>
                  <p>Seconds</p>
                </div>
              </div>

              <button onClick={() => setTimerActive(true)}>Place Bid</button>
            </div>
          </div>
        </div>

        <div className="more">
          <h1 className="more-text">More from this artist</h1>

          <button>
            <img src={strelka} className="strelka" alt="" />
            <NavLink to="/artist-page" className="sec-p10">
              {" "}
              Go To Artist Page
            </NavLink>
          </button>
        </div>

        <div className="anima-gird" style={{ marginTop: "50px" }}>
          {hayvonData.map((item) => (
            <div key={item.id} className="anima-card">
              <img src={item.img} alt={item.name} className="anima-card-img" />

              <div className="anima-card-info">
                <div className="anima-card-top">
                  <h3 className="anima-card-name">{item.name}</h3>
                </div>

                <div className="nik">
                  <img src={item.rasm} alt="" className="anima-card-avatar" />
                  <p className="anima-name">Orbitian</p>
                </div>

                <div className="anima-card-prices">
                  <div>
                    <p className="anima-price-label">Price</p>
                    <p className="anima-price-value">{item.price}</p>
                  </div>

                  <div>
                    <p className="anima-price-label">Highest Bid</p>
                    <p className="anima-price-value">{item.highestBid}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Market;
