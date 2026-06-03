import React from 'react'
import "./About.css";
import Card from "../Card/Card";
import Mern from "../../assets/mern.png";
import Java from "../../assets/java.png";
import Dsa from "../../assets/dsa.png";

function About() {
  return (
    <div id="about">

      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
        
</div>

<div className="aboutdetails">
<div className="aboutinfo">
<h1>Personal Info</h1>
<ul>
<li><span>Name</span> : Ramesh Chandra Mahato</li>
<li><span>AGE</span> : 21</li>
<li><span>GENDER</span> : MALE</li>
<li><span>LANGUAGE</span> : Hindi, English, Bengali</li>
</ul>


</div>

<div className="education">
<h1>Education</h1>
<ul>
<li><span>DEGREE</span> : B.Tech</li>
<li><span>BRANCH</span> : Computer Science</li>
<li><span>UNIVERSITY</span> : jharKhand University of Technology</li>
<li><span>CGPA</span> : 7.0</li>
</ul>

</div>


<div className="Skills">
<h1>Skills</h1>
<ul>
<li>MERN STACK DEVELOPER</li>
<li>JAVA</li>
<li>DSA</li>

</ul>
</div>

</div>

      </div>
<div className="rightabout">
  <Card tittle="MERN STACK WEB DEVELOPER" image={Mern}/>
  <Card tittle="JAVA DEVELOPER" image={Java}/>
  <Card tittle="DSA SPECIALIST" image={Dsa}/>
</div>
    </div>
  )
}

export default About;
