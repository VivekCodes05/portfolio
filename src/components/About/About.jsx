import React from 'react'
import './About.css'
import Card from '../Card/Card.jsx'
import mern from '../../assets/images/mern.png'
import sql from '../../assets/images/sql.png'
import dsa1 from '../../assets/images/dsa1.png'
function About() {
  return (
    <div id="about">
      <div className="aboutleft">
        <div id="circle-line">
          <div id="circle"></div>
          <div id="line"></div>
          <div id="circle"></div>
          <div id="line"></div>
          <div id="circle"></div>
        </div>
        <div id="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
          <ul>
            <li><span>NAME : </span>VIVEK KUMAR</li>
            <li><span>AGE : </span>22</li>
            <li><span>GENDER : </span>MALE</li>
            <li><span>LANGUAGE KNOWN : </span>ENGLISH , HINDI</li>
          </ul>
          </div>
        <div className="education">
          <h1>Education</h1>
          <ul>
            <li><span>DEGREE : </span>B.Tech</li>
            <li><span>BRANCH : </span>INFORMATION TECHNOLOGY</li>
            <li><span>CGPA : </span>7.95</li>
          </ul>
        </div>
        <div className="skills">
          <h1>Skills</h1>
          <ul>
            <li>FRONT END WEB DEVELOPER</li>
            <li>DSA PROBLEM SOLVING</li>
            <li>SQL</li>
          </ul>
        </div>
        </div>
        
          
      
      </div>
      <div className="aboutright">
        <Card title="FRONT END WEB DEVELOPER" image={mern}/>
        <Card title="SQL" image={sql}/>
        <Card title="DATA STRUCTURES & ALGORITHMS" image={dsa1}/>
      </div>
    </div>
  )
}

export default About
