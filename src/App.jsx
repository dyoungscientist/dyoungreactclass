//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
function Banner(){
  return(
    <div>
      <h2> Banner Section</h2>
      <p> This is the hero section </p>
    </div>
  )
}
function About(){
  return( <div>
    <h2> About</h2>
  <h3>React is so great, really saving lives out here </h3>
    <p> Doing the lord's work </p>
  </div>
  )
}
function Services(){
  return(
    <div>
      <h2>
        Welcome to Our Services
      </h2>
      <p>
        We offer a range of products:
        <li>
          <ol>
            WEBDEV
          </ol>
          <ol>
            UI/UX
          </ol>
          <ol>
            AI INTEGRATION
          </ol>
        </li>
      </p>
    </div>
  )
}
function Contact(){
  return(
    <div>
      <h2> Contact Us:</h2>
      <li>
        <ol>
          phone: +234 8165662655
        </ol>
        <ol email='email'>
          email: darasimiadesida8@gmail.com
        </ol>
        <ol>
          Pintrest: dara_you
        </ol>
      </li>
    </div>
  )
}
function App() {
  return (
    <div>
      <h1>
    THIS IS MY FIRST REACT APP
      </h1>
      <Banner/> 
      <About/>
      <Services/>
      <Contact/>
      <p> This is the app's main component</p>
    </div>
  )
}

export default App
