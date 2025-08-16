import React from 'react';
import profile from '../assets/profile.jpg';

function Home() {
  return (
    <section id="home" className="vh-100 d-flex align-items-center home-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
            <h1 className="main-title">I'm a Full Stack Web Developer</h1>
            <div className="social-icons mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="me-3 text-danger fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://www.instagram.com/alabrar.shop?igsh=dmlidGFjanZlcTg=" target="_blank" rel="noopener noreferrer" className="me-3 text-danger fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://github.com/abra1hammouri" target="_blank" rel="noopener noreferrer" className="me-3 text-danger fs-4">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/abrar-hammouri-?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="me-3 text-danger fs-4">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-danger fs-4">
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <div className="profile-wrapper">
              <img
                src={profile}
                alt="Abrar"
                className="profile-img"
                width="220"
                height="220"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;