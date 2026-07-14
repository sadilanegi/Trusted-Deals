import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      
      <div className="app-container">
        <div className="glass-card">
          <div className="loader">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          
          <h1 className="title">Trusted Deals</h1>
          <p className="subtitle">
            A premium real estate experience by <strong>Ravi Jain</strong>. <br/><br/>
            Our new platform is currently under construction{dots}
          </p>
          
          <button className="notify-btn" onClick={() => alert("Thanks! We'll notify you when we launch.")}>
            Notify Me
          </button>
        </div>
      </div>
    </>
  )
}

export default App
