import React from 'react'
import "./Footer.css"
import img2 from "../assets/img2.png"
import imgNechchidur from "../assets/Icons.png"

const Footer = () => {
  return (
    <div className='ft-body'>
        
        <footer>

            <div className='ft-ota1'>
                
                <div className='bola'>
 
                    <img src={img2} className='img22' alt="" />
                    <h1 className='ft-text'>NFT MarketPlace</h1>

                </div>

                <p className='ft-p'>NFT marketplace UI created with Anima for Figma.</p>

                <p className='ft-p2'>Join our community</p>

                <img src={imgNechchidur} className='imgNechchidur' alt="IMG" />

            </div>

            <div className="ft-ota2">

                <h1>Explore</h1>
                <p>Marketplace</p>
                <p>Rankings</p>
                <p>Connect a wallet</p>

            </div>

            <div className="ft-ota3">

                <h1>Join our weekly digest</h1>
                <p>Get exclusive promotions & updates straight to your inbox.</p>

                <input type="email" placeholder='Enter your email here' className='input1'/>
                <button className='obuna'>Subscribe</button>

            </div>

        </footer>

        <hr />
        <p className='ppp'>Ⓒ NFT Market. Use this template freely.</p>

    </div>
  )
}

export default Footer