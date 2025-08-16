import React from 'react';
import '../css/style.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const skills = [
  { name: 'HTML', icon: 'bi bi-filetype-html' },
  { name: 'CSS', icon: 'bi bi-filetype-css' },
  { name: 'JavaScript', icon: 'bi bi-filetype-js' },
  { name: 'Bootstrap', icon: 'bi bi-bootstrap' },
  { name: 'React', icon: 'bi bi-lightning' },
  { name: 'Git & GitHub', icon: 'bi bi-git' },
  { name: 'Responsive Design', icon: 'bi bi-phone' },
  { name: 'Figma', icon: 'bi bi-vector-pen' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="skills-section py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Skills</h2>
        <div className="row justify-content-center">
          {skills.map((skill, index) => (
            <div key={index} className="col-6 col-md-3 mb-4 text-center">
              <i className={`${skill.icon} skill-icon mb-2`}></i>
              <h6>{skill.name}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;