import React from 'react'
import man from '../../assets/images/man.png'
import ReactTypingEffect from 'react-typing-effect'
import './Home.css'
function Home() {
  return (
    <div id="home">
      <div className="homeleft">
        <div className="line1">I'M</div>
        <div className="line2">VIVEK KUMAR</div>
        {/* <div className="line3">
          <ReactTypingEffect
            text={["Developer", "Designer", "Learner"]} // 👈 texts to type
            speed={100}          // typing speed (ms per character)
            eraseSpeed={60}      // erasing speed
            typingDelay={500}    // delay before start typing
            eraseDelay={1500}    // delay before erasing
            cursor="|" />
        </div> */}
        <div id="button">
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="homeright">
        <img src={man} alt=""/>
      </div>
    </div>
  )
}

export default Home
