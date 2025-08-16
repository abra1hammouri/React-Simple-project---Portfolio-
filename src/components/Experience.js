import React from 'react';
import '../css/style.css';
import expImage from '../assets/exp.jpg';

function Experience() {
  return (
    <section id="experience" className="experience-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6  px-4 col-12 text-center mb-4 mb-md-0">
            <img src={expImage} alt="Experience at TAG" className="experience-img" />
          </div>

          <div className="col-md-6 col-12  px-4">
            <h2 className="section-title mb-3">Professional Experience</h2>
            <div className="experience-text p-3 rounded shadow-sm">
              <h5 className="company-name mb-2">Talal Abu-Ghazaleh Organization</h5>
              <p className="section-text mb-2">
                I worked for one year at Talal Abu-Ghazaleh Organization, where I gained hands-on experience in web development within a professional and fast-paced environment.
              </p>
              <p className="section-text">
                During my time there, I focused on building responsive user interfaces, optimizing performance, and collaborating with cross-functional teams. This experience strengthened my skills in HTML, CSS, Bootstrap, and React, and taught me how to deliver clean, scalable code that enhances user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;