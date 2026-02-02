import React from 'react';

const Hero = () => {
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2053')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '80vh',
    display: 'flex',
    alignItems: 'center',
    color: 'white'
  };

  return (
    <section style={heroStyle}>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h6 className="text-uppercase tracking-widest mb-3">Welcome to Alday Healthcare</h6>
            <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Caring for Your Health, <br /> Caring for Your Beauty
            </h1>
            <p className="lead mb-5">Experience world-class medical services with a modern touch.</p>
            <button className="btn btn-outline-light btn-lg px-5 rounded-0">
              DISCOVER NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;