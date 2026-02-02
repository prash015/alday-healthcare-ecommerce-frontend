import React from 'react';

const services = [
  { id: 1, title: 'Primary Care', icon: 'bi-heart-pulse' },
  { id: 2, title: 'Dental Care', icon: 'bi-capsule' },
  { id: 3, title: 'Diagnostics', icon: 'bi-microscope' },
];

const Services = () => {
  return (
    <div className="container my-5 py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Our Medical Services</h2>
        <div className="mx-auto" style={{ width: '50px', height: '2px', backgroundColor: '#333' }}></div>
      </div>
      <div className="row g-4">
        {services.map((service) => (
          <div className="col-md-4" key={service.id}>
            <div className="card border-0 text-center p-4 shadow-sm h-100">
              <div className="card-body">
                <h3 className="h5 mb-3">{service.title}</h3>
                <a href="#" className="text-decoration-none text-dark border-bottom border-dark pb-1">
                  VIEW SERVICE
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;