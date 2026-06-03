import React from 'react'
import './Contact.css';
import contact from "../../assets/contact.png";
function Contact() {
  return (
    <div id="contact">
      <div className = "left-contact">
        <img src = {contact} alt = "" />
      </div>
      <div className ="right-contact">
        <form action="https://formspree.io/f/mqewogqz" method="POST">
          <input type = "username" type ="text" placeholder = "Enter your name"/>
          <input type = "email" type ="email"  placeholder="email"/>
          <textarea name="message" id="textarea" placeholder="Message me"></textarea>
          <input type ="Submit"  id = "btn" value="Submit"/>
        </form>
      </div>
    </div>
  )
}

export default Contact
