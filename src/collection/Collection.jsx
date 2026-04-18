import React from 'react'
import "./Collection.css"
import rasm1 from "../assets/img6.png"
import { useNavigate } from 'react-router-dom'

const Collection = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="collection">
        <h1 className='collection-h1'>Trending Collection</h1>
        <p className='collection-p'>Checkout our weekly updated trending collection.</p>
        <img
          src={rasm1}
          className='collection-img'
          alt="Trending Collection"
          onClick={() => navigate("/placemarket")}
          style={{ cursor: "pointer" }}
        />
      </div>
    </div>
  )
}

export default Collection