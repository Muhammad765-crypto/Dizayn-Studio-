import React from 'react'
import "../discover/Discover.css"
import img3 from "../assets/img3.png"
import img4 from "../assets/img4.png"
import img5 from "../assets/img5.png"

const Discover = () => {
  return (
    <div className='disc-body'>
        
        <div className='disc-doda1'>

            <div className='disc-ota1'>

                <h1 className='dis-text1'>Discover digital art & Collect NFTs</h1>
                <p className='dis-p'>NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from more than 20k NFT artists.</p>
                <button className='dis-btn1'>
                    <img src={img3} alt="IMG" className='img3' />
                    <p className='dis-p1'>Get Started</p>
                </button>

                <div className='disc-bola'>

                    <div className="dis-bola">
                        <h1 className='dis-bola-text'>240k+ </h1>
                        <p className='dis-bola-p'>Total Sale</p>
                    </div>

                    <div className="dis-bola">
                        <h1 className='dis-bola-text'>100k+</h1>
                        <p className='dis-bola-p'>Auctions</p>
                    </div>

                    <div className="dis-bola">
                        <h1 className='dis-bola-text'>240k+</h1>
                        <p className='dis-bola-p'>Artists</p>
                    </div>

                </div>

            </div>
            {/* dis-ota1 tugadi */}

            <div className="dis-ota2">

                <div className='dis-box'>

                    <img src={img4} className='img4' alt="IMG" />
                    <h1>Space Walking</h1>

                    <div className='box'>

                        <img src={img5} alt="" />
                        <p className='name'>Animakid</p>

                    </div>

                </div>

            </div>

        </div>

    </div>
  )
}

export default Discover