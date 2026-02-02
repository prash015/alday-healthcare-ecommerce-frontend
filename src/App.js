import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import your new components
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';

function App() {
  return (
    <div className="App">
      {/* The Header is fixed-top, so it sits over the Hero */}
      <Header />
      
      <main>
        {/* The Hero provides the dark background for the transparent navbar */}
        <Hero />
        
        {/* Services section will be the scroll target to test the navbar color change */}
        <Services />
        <Products/>
        
        {/* Placeholder for future sections (Products/Footer) to ensure page height for scrolling */}
        <div style={{ height: '100vh', backgroundColor: '#f9f9f9' }} className="d-flex align-items-center justify-content-center">
          <p className="text-muted italic">More sections coming soon...</p>
        </div>
      </main>
    </div>
  );
}

export default App;