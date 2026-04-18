import React from 'react'
import "./connect.css"
import conectImg1 from "../assets/conect-img.png"
import conectImg2 from "../assets/Coinbase.png"
import conectImg3 from "../assets/Wallet Connect.png"
import conectImg4 from "../assets/Metamask.png"


const Connect = () => {
  return (
    <div>
        
        <div className='cn-ota1'>

            <div className='cn-bola1'>

                <img src={conectImg1} className='conect-img1' alt="" />

            </div>

            <div className='cn-bola2'>

                <h1>Connect wallet</h1>
                <p>Choose a wallet you want to connect. There are several wallet providers.</p>

                <div className='cn-bola3'>

                    <a target='_blank' href="https://metamask.io/ru">
                        <img src={conectImg4} className='conect-img2' alt="" />
                    </a>
                    <a target='_blank' href="https://walletconnect.com/">
                    <img src={conectImg3} className='conect-img2' alt="" />
                    </a>
                    <a target='_blank' href="https://www.coinbase.com/ru">
                    <img src={conectImg2} className='conect-img2' alt="" />
                    </a>

                </div>

            </div>

        </div>

    </div>
  )
}

export default Connect