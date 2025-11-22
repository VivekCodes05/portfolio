import React from 'react'
import './Contact.css'
import phone from '../../assets/images/contact.png';

function Contact() {
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={phone} alt=""/>
      </div>
      <div className="rightcontact">
        <form id="contactform" method='POST' action="https://formspree.io/f/mvglkjbd">
          <input type="text" name="username" placeholder="Your Name" required/>
          <input type="email" name="email" placeholder="Your Email" required/>
          <textarea name="message" placeholder='Message me'/>
          <input type="submit" id='btn' value="Submit"/>

        </form>
      </div>
    </div>
  )
}

export default Contact
