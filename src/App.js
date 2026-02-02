import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./pages/About";
import './App.css';

// Import your new components
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';

function App() {
  return (
    <BrowserRouter>
      <div className="App">

        {/* Header stays OUTSIDE routes so it appears on all pages */}
        <Header />

        <Routes>

          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <main>
                <Hero />
                <Services />
                <Products />

                <div
                  style={{ height: "100vh", backgroundColor: "#f9f9f9" }}
                  className="d-flex align-items-center justify-content-center"
                >
                  <p className="text-muted italic">
                    More sections coming soon...
                  </p>
                </div>
              </main>
            }
          />

          {/* ABOUT PAGE */}
          <Route path="/about" element={<About />} />

        </Routes>

      </div>
    </BrowserRouter>
  );
}


export default App;