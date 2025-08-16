import React from 'react';
import '../css/style.css';
import ecommerceImg from '../assets/projects/ecommerce.jpg';
import todoImg from '../assets/projects/todo.jpg';
import educationImg from '../assets/projects/education.jpg';

const projects = [
  {
    title: 'E-Commerce Website',
    description: 'A modern online store with responsive design, product filtering, and cart functionality.',
    image: ecommerceImg
  },
  {
    title: 'To-Do List App',
    description: 'A task management app with add/edit/delete features and local storage support.',
    image: todoImg
  },
  {
    title: 'Educational Platform',
    description: 'A learning website offering structured courses, quizzes, and progress tracking.',
    image: educationImg
  }
];

function Projects() {
  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">My Projects</h2>
        <div className="row justify-content-center">
          {projects.map((project, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="project-card text-center p-4 h-100 shadow-sm rounded">
                <img src={project.image} alt={project.title} className="project-img mb-3" />
                <h5 className="project-title mb-2">{project.title}</h5>
                <p className="project-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;