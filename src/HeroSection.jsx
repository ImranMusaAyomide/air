import React from 'react';
import './HeroSection.css';

// Replace these imports with your actual image paths
import paintingImg from './assets/painting.jpg'; 
import recentCallsImg from './assets/recent-calls.jpg';
import statisticsImg from './assets/statistics.jpg';

const HeroSection = () => {
  return (
    <section className="hero-container">
      {/* Navigation Bar */}
      <nav className="hero-nav">
        <div className="logo">aircalling</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="login-btn">Login</button>
      </nav>

      <div className="hero-content">
        {/* Left Side: Text Content */}
        <div className="hero-left">
          <h1 className="hero-title">
            Adding Care <br /> through Voice Calls.
          </h1>
          <p className="hero-subtitle">
            With aircalling get more meetings without the pain of the 
            excel... NO SIP or softphone Required!
          </p>
          <button className="cta-button">Get Started</button>
        </div>

        {/* Right Side: Floating UI Elements */}
        <div className="hero-right">
          <div className="image-stack">
            <div className="card main-image">
              <img src={paintingImg} alt="Abstract Art" />
            </div>
            <div className="card recent-calls">
              <img src={recentCallsImg} alt="Recent Calls UI" />
            </div>
            <div className="card statistics">
              <img src={statisticsImg} alt="Statistics Chart" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;