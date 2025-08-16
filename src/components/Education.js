import React from 'react';
import '../css/style.css';
import bauImage from '../assets/bau.jpg';

function Education() {
  return (
    <section className="education-section container d-flex" id="education">
      <div className="row w-100">
        <div className="col-md-6  col-12 d-flex flex-column justify-content-center ps-md-5 pe-md-4 py-5 px-4 text-start">
          <h2 className="section-title mb-4">Bachelor of Computer Engineering</h2>
          <p className="section-text">
            Earned from Al-Balqa Applied University, this degree laid the foundation for strong programming, networking, and system architecture skills. It fuels my passion for creating well-engineered, visually appealing web experiences.
          </p>
        </div>
        <div className="col-md-6 col-12 px-4 p-0">
           <img src={bauImage} alt="Al-Balqa Applied University" className="education-img" />
        </div>
      </div>
    </section>
  );
}

export default Education;