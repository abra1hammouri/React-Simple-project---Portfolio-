import React from 'react';
import '../css/style.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const services = [
  {
    title: 'Web Design',
    icon: 'bi bi-layout-text-window',
    description: 'Lorem ipsum dolor sit amet, consectetur sadi aliquyam erat, sed diam voluptua. At vero eos accusam et justo duo dolores.'
  },
  {
    title: 'Digital Marketing',
    icon: 'bi bi-megaphone',
    description: 'Lorem ipsum dolor sit amet, consectetur sadi aliquyam erat, sed diam voluptua. At vero eos accusam et justo duo dolores.'
  },
  {
    title: 'Mobile Apps',
    icon: 'bi bi-phone',
    description: 'Lorem ipsum dolor sit amet, consectetur sadi aliquyam erat, sed diam voluptua. At vero eos accusam et justo duo dolores.'
  }
];

function Services() {
  return (
    <section id="services" className="services-section py-5">
      <div className="container text-center">
        <h6 className="section-subtitle text-uppercase text-muted mb-2">What We Do</h6>
        <h2 className="section-title mb-5">Our Services</h2>
        <div className="row justify-content-center">
          {services.map((service, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="service-card p-4 h-100 shadow-sm rounded">
                <i className={`${service.icon} service-icon mb-3`}></i>
                <h5 className="service-title mb-2">{service.title}</h5>
                <p className="service-description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;