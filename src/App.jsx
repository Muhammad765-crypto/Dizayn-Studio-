import React from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";

import Nav from "./navbar/Nav";
import Discover from "./discover/Discover";
import How from "./how it works/how";
import Collection from "./collection/Collection";
import Creators from "./creators/Creators";
import Footer from "./footer/Footer";
import Catigories from "./catigories/Catigories";
import Create from "./create-accaunt/Create";
import TopCreators from "./top/TopCreators";
import Artist from "./artist-page/animakid/Anima";
import NFTDiscover from "./NFTDiscover/NFTDiscover";
import Market from "./marketPlace/market";
import Placemarket from "./placemarket/Marketplace";
import Connect from "./connect-wallet/Connect";
import { CartProvider } from "./Cartcontext";
import Cart from "./Cart";

const App = () => {
  return (
    <CartProvider>
      <div className="body">
        <Nav />
        <Cart />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Discover />
                <Collection />
                <Creators />
                <Catigories />
                <NFTDiscover />
                <How />
              </>
            }
          />
          <Route path="/TopCreators" element={<TopCreators />} />
          <Route path="/create" element={<Create />} />
          <Route path="/anima/:id" element={<Artist />} />
          <Route path="/NFTDiscover" element={<NFTDiscover />} />
          <Route path="/marketPlace" element={<Market />} />
          <Route path="/placemarket" element={<Placemarket />} />
          <Route path="/connect-wallet" element={<Connect />} />
          <Route path="/artist-page" element={<Artist />} />
        </Routes>

        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;