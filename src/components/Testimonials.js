import React from 'react';
import '../css/style.css';

const testimonials = [
  {
    name: 'Sarah Khalil',
    role: 'UI/UX Designer',
    quote: 'Working with Abrar was a fantastic experience. Her attention to detail and clean code made our collaboration seamless and efficient.',
    avatar: require('../assets/testimonials/sarah.jpg')
  },
  {
    name: 'Omar Haddad',
    role: 'Project Manager',
    quote: 'Abrar delivered the front-end components ahead of schedule with pixel-perfect precision. Her responsiveness and professionalism are unmatched.',
    avatar: require('../assets/testimonials/omar.jpg')
  },
  {
    name: 'Lina Al-Masri',
    role: 'Software Engineer',
    quote: 'I was impressed by Abrar’s ability to turn complex UI ideas into elegant, responsive designs. She’s a true front-end expert.',
    avatar: require('../assets/testimonials/lina.jpg')
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Testimonials</h2>
        <div className="row justify-content-center">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="testimonial-card p-4 h-100 text-center shadow-sm rounded">
                <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-avatar mb-3" />
                <p className="testimonial-quote">“{testimonial.quote}”</p>
                <h6 className="testimonial-name mt-3">{testimonial.name}</h6>
                <span className="testimonial-role text-muted">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;