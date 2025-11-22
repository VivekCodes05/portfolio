import React from 'react'
import './Project.css'
import Card from '../Card/Card.jsx'
import portfolio from '../../assets/images/portfolio.png'
import ecommerce from '../../assets/images/commerce.jpeg'
import foodcommerce from '../../assets/images/foodcommerce.png'
import driver from '../../assets/images/driver.png'
import cane from '../../assets/images/cane.png'
function Project() {
  return (
   <div id="project">
  <h1 id="projects-title">Projects on WebDevelopment with UI/UX & ML</h1>
    <div className="slider">
        <Card title="Personal Portforlio" image={portfolio}/>
        <Card title="E-Commerce Website" image={ecommerce}/>
        <Card title="Food Commerce Website" image={foodcommerce}/>
        <Card title="Driver Drowsiness Detection" image={driver}/>
        <Card title="Cane Management Simplified" image={cane}/>

    </div>
    <h1 id="scroll-hint">Scroll right for more &rarr; </h1>
   

    
   </div>
  )
}

export default Project
