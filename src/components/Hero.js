import React from 'react';
import heroImage from '../assets/hero.jpg';

function Hero() {
  const heroStyle = {
  backgroundImage: `url(${heroImage})`,
  backgroundSize: 'cover',         
  backgroundPosition: 'center',    
  backgroundRepeat: 'no-repeat',
  width: '100%',
  minHeight: '60vh',               
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 20px',
  boxSizing: 'border-box',


  };

  return (
    <section style={heroStyle}>
      <div className="container">
        <h1 className="display-4 fw-bold">Welcome to Ranger Shop</h1>
        <p className="lead">Discover minimal, modern products that elevate your lifestyle.</p>
        <a href="#products" className="btn btn-light btn-lg mt-3">Start Shopping</a>
      </div>
    </section>
  );
}

export default Hero;