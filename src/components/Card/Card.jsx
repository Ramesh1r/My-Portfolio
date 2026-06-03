import React from 'react'
import "./Card.css";
import Mern from "../../assets/mern.png";

function Card({tittle,image}) {
  return (
    <div className="card ">
      <h1>{tittle}</h1>
    
    <div className="hovercard ">
      <img src={image} alt="" />
      </div>
    </div>
  )
}

export default Card
