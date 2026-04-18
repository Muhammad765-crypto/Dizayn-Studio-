import React, { useState } from "react";
import "./TopCreators.css";

const datasets = {
  today: [
    {
      name: "Jaydon Ekstrom Bothman",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    { name: "Ruben Carder", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Alfredo Septimus",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    { name: "Davis Franci", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    { name: "Livia Rosser", change: "+1.41%", sold: "003", volume: "12.4 ETH" },
    { name: "Kianna Donin", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Phillip Lipshutz",
      change: "+1.41%",
      sold: "003",
      volume: "12.4 ETH",
    },
    { name: "Maria Rosser", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Kianna Stanton",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    { name: "Angel Lubin", change: "+1.41%", sold: "003", volume: "12.4 ETH" },
    {
      name: "Allison Torff",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    {
      name: "Davis Workman",
      change: "+1.41%",
      sold: "003",
      volume: "12.4 ETH",
    },
    {
      name: "Lindsey Lipshutz",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    { name: "Randy Carder", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Lydia Culhane",
      change: "+1.41%",
      sold: "003",
      volume: "12.4 ETH",
    },
    { name: "Rayna Bator", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Jocelyn Westervelt",
      change: "+1.41%",
      sold: "003",
      volume: "12.4 ETH",
    },
    {
      name: "Marilyn Torff",
      change: "+1.41%",
      sold: "002",
      volume: "12.4 ETH",
    },
    { name: "Skylar Levin", change: "+1.41%", sold: "002", volume: "12.4 ETH" },
    {
      name: "Terry Dorwart",
      change: "+1.41%",
      sold: "003",
      volume: "12.4 ETH",
    },
  ],
  week: [
    { name: "Maria Rosser", change: "+3.12%", sold: "014", volume: "88.2 ETH" },
    {
      name: "Jaydon Ekstrom Bothman",
      change: "+2.85%",
      sold: "011",
      volume: "76.5 ETH",
    },
    { name: "Livia Rosser", change: "+2.40%", sold: "009", volume: "61.3 ETH" },
    {
      name: "Kianna Stanton",
      change: "+2.10%",
      sold: "008",
      volume: "54.0 ETH",
    },
    { name: "Angel Lubin", change: "+1.95%", sold: "007", volume: "47.8 ETH" },
    {
      name: "Allison Torff",
      change: "+1.80%",
      sold: "007",
      volume: "43.2 ETH",
    },
    {
      name: "Davis Workman",
      change: "+1.65%",
      sold: "006",
      volume: "38.9 ETH",
    },
    { name: "Ruben Carder", change: "+1.50%", sold: "005", volume: "34.5 ETH" },
    {
      name: "Alfredo Septimus",
      change: "+1.35%",
      sold: "005",
      volume: "30.1 ETH",
    },
    {
      name: "Jocelyn Westervelt",
      change: "+1.20%",
      sold: "004",
      volume: "25.7 ETH",
    },
  ],
  month: [
    {
      name: "Davis Franci",
      change: "+8.20%",
      sold: "042",
      volume: "320.0 ETH",
    },
    {
      name: "Phillip Lipshutz",
      change: "+7.50%",
      sold: "039",
      volume: "298.5 ETH",
    },
    {
      name: "Terry Dorwart",
      change: "+6.90%",
      sold: "035",
      volume: "270.0 ETH",
    },
    {
      name: "Lindsey Lipshutz",
      change: "+6.10%",
      sold: "031",
      volume: "241.3 ETH",
    },
    {
      name: "Randy Carder",
      change: "+5.40%",
      sold: "028",
      volume: "214.6 ETH",
    },
    {
      name: "Lydia Culhane",
      change: "+4.80%",
      sold: "025",
      volume: "190.0 ETH",
    },
    { name: "Rayna Bator", change: "+4.20%", sold: "022", volume: "167.4 ETH" },
    {
      name: "Marilyn Torff",
      change: "+3.60%",
      sold: "019",
      volume: "145.8 ETH",
    },
    {
      name: "Skylar Levin",
      change: "+3.00%",
      sold: "016",
      volume: "124.2 ETH",
    },
    {
      name: "Kianna Donin",
      change: "+2.40%",
      sold: "013",
      volume: "102.6 ETH",
    },
  ],
  alltime: [
    {
      name: "Jaydon Ekstrom Bothman",
      change: "+42.0%",
      sold: "512",
      volume: "4200.0 ETH",
    },
    {
      name: "Davis Franci",
      change: "+38.5%",
      sold: "480",
      volume: "3950.0 ETH",
    },
    {
      name: "Phillip Lipshutz",
      change: "+35.0%",
      sold: "445",
      volume: "3640.0 ETH",
    },
    {
      name: "Maria Rosser",
      change: "+31.5%",
      sold: "410",
      volume: "3320.0 ETH",
    },
    {
      name: "Kianna Donin",
      change: "+28.0%",
      sold: "375",
      volume: "3000.0 ETH",
    },
    {
      name: "Ruben Carder",
      change: "+24.5%",
      sold: "340",
      volume: "2680.0 ETH",
    },
    {
      name: "Alfredo Septimus",
      change: "+21.0%",
      sold: "305",
      volume: "2360.0 ETH",
    },
    {
      name: "Livia Rosser",
      change: "+17.5%",
      sold: "270",
      volume: "2040.0 ETH",
    },
    {
      name: "Angel Lubin",
      change: "+14.0%",
      sold: "235",
      volume: "1720.0 ETH",
    },
    {
      name: "Terry Dorwart",
      change: "+10.5%",
      sold: "200",
      volume: "1400.0 ETH",
    },
  ],
};

const avatarColors = [
  "#e8a0bf",
  "#a0c4e8",
  "#a0e8c4",
  "#e8c4a0",
  "#c4a0e8",
  "#e8e0a0",
  "#a0e8e8",
  "#e8a0a0",
  "#a0a0e8",
  "#c4e8a0",
];

const getInitials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const TABS = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
  { key: "alltime", label: "All Time" },
];

const TopCreators = () => {
  const [activeTab, setActiveTab] = useState("today");

  const creators = datasets[activeTab];

  return (
    <div className="tc-wrap">

      <div className="tc-hero">
        <h1>Top Creators</h1>
        <p>Check out top ranking NFT artists on the NFT Marketplace.</p>
      </div>

      {/* TABS */}
      <div className="tc-tabs-row">
        <div className="tc-tabs">
          {TABS.map((tab) => (
            <div
              key={tab.key}
              className={`tc-tab${activeTab === tab.key ? " active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </div>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="tc-table-wrap">
        <div className="tc-table-header">
          <span></span>
          <span>Artist</span>
          <span>Change</span>
          <span>Sold</span>
          <span>Volume</span>
        </div>

        {creators.map((creator, i) => (
          <div className="tc-row" key={i}>
            <span className="tc-rank">{i + 1}</span>
            <div className="tc-artist">
              <div
                className="tc-avatar"
                style={{ background: avatarColors[i % avatarColors.length] }}
              >
                {getInitials(creator.name)}
              </div>
              <span className="tc-name">{creator.name}</span>
            </div>
            <span className="tc-change">{creator.change}</span>
            <span className="tc-sold">{creator.sold}</span>
            <span className="tc-volume">{creator.volume}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopCreators;
