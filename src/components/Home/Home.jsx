import React from 'react'
import "./Home.css";
import man from "../../assets/man.png";
import { Typewriter } from "react-simple-typewriter";
function Home() {
  return (
   
      <div id="home">
        <div className="lefthome">
          <div className="homedetails">
            <div className="line1">I'M</div>
            <div className="line2">RAMESH</div>
            <div className="line3"> <Typewriter
  words={["FRONTEND DEVELOPER", " SOFTWARE ENGINEER", "WEB DESIGNER", "EDITOR"]}
  speed={50}
  eraseSpeed={1000}
  erasedelay={500}
  cursor='_'
/></div>
<button>Hire me</button>
        
          </div>
        </div>
    
      <div className="righthome">
        <img src={man} alt="man" />
      </div>-
    </div>
  )
}

export default Home
