
import React from 'react';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



function App() {
  return (
    <main className='App'   data-bs-spy="scroll"
        data-bs-target="#navbar"
        data-bs-offset="100"
        className="scrollspy-example"
        tabIndex="0">
      <Home />
      <Navbar />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />


    </main>
  );
}

export default App;