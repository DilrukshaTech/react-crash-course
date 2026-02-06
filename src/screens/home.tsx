

import './home.css'
import Button from '../components/Button'

export default function Home() {
  return (
    <div className="home-container">
    <div className="hero-section">
        <h1 className="hero-title">Welcome to my home page</h1>
        <p className="hero-subtitle">
            Bilid amazing app with react
        </p>
    </div>
   <Button to="/about" text="About Us"/>
    </div>
  )
  
  
}
