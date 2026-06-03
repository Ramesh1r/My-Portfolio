import React from 'react'
import Card from '../Card/Card';
import "./Project.css";
import Virtual from "../../assets/va.png";
import Fitness from "../../assets/fitness.png";
import Chatbot from "../../assets/chatbot.png";
import TextToImage from "../../assets/texttoimage.png";

function Project() {
  return (
    <div    id="Project">
        <h1>1+Experience in Web Development</h1>
        
            <div className="slider">
            <Card tittle="VIRTUAL ASSISTANT" image={Virtual}/>
            <Card tittle="AI Powered FITNESS WEBSITE" image={Fitness}/>
            
            <Card tittle="AI CHATBOT" image={Chatbot}/>
            <Card tittle="AI TEXT TO IMAGE GENERATOR" image={TextToImage}/>
            
        </div>
        </div>
  )
}

export default Project
