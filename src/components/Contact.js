import React from 'react';
import '../css/style.css';
import contactImg from '../assets/contact.jpg';

function Contact() {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0 text-center">
            <img src={contactImg} alt="Contact illustration" className="contact-img" />
          </div>

          <div className="col-md-6 col-12 px-4">
            <h2 className="section-title mb-3">Get In Touch</h2>
            <p className="contact-description mb-4">
              Feel free to reach out for collaborations, project inquiries, or just to say hello.
              I'm always open to new ideas and opportunities in the world of web development.
            </p>
            <form>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Name" required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Email" required />
              </div>
              <div className="mb-3">
                <textarea className="form-control" rows="4" placeholder="Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-danger">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;