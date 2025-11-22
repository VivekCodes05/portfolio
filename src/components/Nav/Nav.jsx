import React from 'react'
import {Link} from 'react-scroll'
import './Nav.css' 
import { useState } from 'react';
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav>
        <h1>
            PORTFOLIO
        </h1>

        <ul className={`desktopmenu ${menuOpen ? "hide" : ""}`}>
            <li>
            <Link to="home" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>HOME</Link>
            </li>
            <li>
            <Link to="about" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>ABOUT</Link>

            </li>
            <li>
            <Link to="contact" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>CONTACT</Link>

            </li>
            <li>
            <Link to="project" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>PROJECT</Link>
            </li>
        </ul>
        <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={()=>setMenuOpen(!menuOpen)}>
           <div className="ham"></div>
           <div className="ham"></div>
           <div className="ham"></div>
        </div>
       
                <ul className={`mobilemenu ${menuOpen ? "open":""}`}>
            <li>
            <Link to="home" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>HOME</Link>
            </li>
            <li>
            <Link to="about" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>ABOUT</Link>

            </li>
            <li>
            <Link to="contact" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>CONTACT</Link>

            </li>
            <li>
            <Link to="project" smooth={true} duration={700} activeClass='active' spy={true} offset={-80}>PROJECT</Link>
            </li>
        </ul>
        
    </nav>
  )
}

export default Nav
