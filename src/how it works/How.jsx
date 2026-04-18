import React from 'react'
import "./How.css"
import img77 from "../assets/img77.png"
import img88 from "../assets/img88.png"
import img99 from "../assets/img99.png"
import img100 from "../assets/img100.png"
import img111 from "../assets/img111.png"

const How = () => {
  return (
    <div className='how-body'>
        
        <img src={img77} className='img7' alt="IMG" />

        <h1 className='how-text1'>How it works</h1>
        <p className='how-p'>Find out how to get started</p>


        <div className='how-ota'>

            <div className="how-bola">

                <img src={img88} className='img8' alt="IMG" />
                <h1 className='how-text'>Setup Your wallet</h1>
                <p className='how-p2'>Set up your wallet of choice. Connect it to the Animarket by clicking the wallet icon in the top right corner.</p>

            </div>

            <div className="how-bola">

                <img src={img99} className='img8' alt="IMG" />
                <h1 className='how-text'>Create Collection</h1>
                <p className='how-p2'>Upload your work and setup your collection. Add a description, social links and floor price.</p>

            </div>

            <div className="how-bola">

                <img src={img100} className='img8' alt="IMG" />
                <h1 className='how-text'>Start Earning</h1>
                <p className='how-p2'>Choose between auctions and fixed-price listings. Start earning by selling your NFTs or trading others.</p>

            </div>

        </div>


        <div className='how-ota2'>

            <div className='how-bola2'>

                <img src={img111} className='img11' alt="img11" />

            </div>

            <div className='how-bola3'>

                <h1 className='how-text3'>Join Our Weekly Digest</h1>
                <p className='how-p3'>Get exclusive promotions & updates straight to your inbox.</p>

                <input type="email" placeholder='Enter your email here' className='input1'/>
                <button className='obuna'>Subscribe</button>

            </div>

        </div>

    </div>
  )
}

export default How
