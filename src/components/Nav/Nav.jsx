import "./Nav.css";
import {Link} from "react-scroll";

function Nav () {

  return (
    <nav>
    
       <h1>Portfolio</h1>
       <ul className='DesktopMenu'>
        <Link  to="home" activeClass='active' spy={true} smooth={true}     duration={500}><li>Home</li></Link>
        <Link activeClass="active" to="about" spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link activeClass='active' to="project" spy={true} smooth={true} duration={500}><li>Project</li></Link>
        <Link activeClass='active' to="contact"  smooth={true} duration={500}><li>Contact</li></Link>
       </ul>
   
       </nav>
  );
}

export default Nav;
