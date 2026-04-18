import React, { useState } from "react";
import "./Create.css"
import imgNimadur from "../assets/Image Placeholder.png";
import user from "../assets/User.png"
import lock from "../assets/LockKey.png"
import habar from "../assets/habar.png"
import { useNavigate } from "react-router-dom";

const create = () => {

  const navigate = useNavigate();

  const [username,setUsername] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const [error,setError] = useState("")

  const handleCreate = () =>{

    if(!username || !email || !password || !confirmPassword){
      setError("Inputlarni to'ldiring")
      
      return
    }

    if(password !== confirmPassword){
      setError("Passwordlar bir xil emas")
      return
    }

    setError("")

    localStorage.setItem("user","true")

    navigate("/")
  }

  return (
    <div>
      <div className="OTA1">
        <div className="BOLA1">
          <img src={imgNimadur} className="img69" alt="" />
        </div>

        <div className="BOLA2">
          <h1 className="bola2-text">Create account</h1>
          <p className="bola2-p">
            Welcome! enter your details and start creating, collecting and
            selling NFTs.
          </p>

          <input 
          type="text" 
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          />
          <img src={user} alt="" />
          <br />

          <input 
          type="email" 
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          />
          <img src={habar} alt="" />
          <br />

          <input 
          type="password" 
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          />
          <img src={lock} alt="" />
          <br />

          <input 
          type="password" 
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
          />
          <img src={lock} alt="" />
          <br />

          <button onClick={handleCreate}>Create Accaount</button>

          {error && <p style={{color:"red"}}>{error}</p>}

        </div>
      </div>
    </div>
  );
};

export default create;