import React from "react";

const About = () => {
  return (
    <div>

      {/* PAGE HERO */}
      <section
        style={{
          paddingTop: "140px",
          paddingBottom: "120px",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1504814532849-cff240bbc503?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <div className="container text-center">
          <h1
            className="fw-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            About Alday Healthcare
          </h1>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            Caring for your health with trust, compassion, and innovation.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="container my-5 py-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="fw-bold mb-4">Who We Are</h2>
            <p className="text-muted">
              Alday Healthcare is committed to delivering high-quality healthcare
              products and services designed to support healthier lives.
            </p>
            <p className="text-muted">
              We combine modern medical solutions with compassionate care to
              ensure trust, safety, and excellence in everything we do.
            </p>
          </div>

          <div className="col-md-6">
            <div
              style={{
                width: "100%",
                height: "320px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "4px",
              }}
            />
          </div>
        </div>
      </section>

      {/* MISSION & VISION (NO IMG TAGS → NO LAG) */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4">

            {/* MISSION */}
            <div className="col-md-6">
              <div className="bg-white shadow-sm h-100">
                <div
                  style={{
                    height: "180px",
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1587502537745-84f5c6f1cfa1?auto=format&fit=crop&w=1200&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="p-4">
                  <h3 className="fw-bold mb-3">Our Mission</h3>
                  <p className="text-muted">
                    To make healthcare accessible, reliable, and patient-focused
                    by delivering trusted medical products and services.
                  </p>
                </div>
              </div>
            </div>

            {/* VISION */}
            <div className="col-md-6">
              <div className="bg-white shadow-sm h-100">
                <div
                  style={{
                    height: "180px",
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1576765607924-bf3f0cbb0139?auto=format&fit=crop&w=1200&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="p-4">
                  <h3 className="fw-bold mb-3">Our Vision</h3>
                  <p className="text-muted">
                    To become a leading healthcare brand recognized for quality,
                    innovation, and compassionate care.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Alday Healthcare</h2>
        </div>

        <div className="row g-4 text-center">
          {[
            {
              title: "Trusted Professionals",
              img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Modern Medical Solutions",
              img: "https://images.unsplash.com/photo-1581093588401-22b08c8e44f6?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Quality & Safety",
              img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Patient-Centered Care",
              img: "https://images.unsplash.com/photo-1576765607924-bf3f0cbb0139?auto=format&fit=crop&w=800&q=80",
            },
          ].map((item) => (
            <div className="col-md-3" key={item.title}>
              <div className="bg-white shadow-sm h-100">
                <div
                  style={{
                    height: "140px",
                    backgroundImage: `url('${item.img}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="p-3">
                  <h6 className="fw-semibold mb-0">{item.title}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark py-5">
        <div className="container text-center text-white">
          <h2
            className="fw-bold mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Health Is Our Priority
          </h2>
          <p className="text-muted mb-4">
            Discover trusted healthcare solutions designed with care and expertise.
          </p>
          <button className="btn btn-outline-light px-4">
            Contact Us
          </button>
        </div>
      </section>

    </div>
  );
};

export default About;
