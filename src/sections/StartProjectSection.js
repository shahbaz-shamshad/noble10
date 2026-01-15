
import React from 'react';
import { Link } from 'react-router-dom';  

function StartProjectSection() {
  return (
    <section className="start-project-section">
      <div className="container text-center">
        <h2 className="start-project-heading">Ready to Start Your Project?</h2>
        <p className="start-project-subtitle">
          Let's turn your ideas into reality with our expertise and proven processes. 
          Get in touch today and take the first step toward success.
        </p>

        <div className="start-project-buttons">
         
          <Link to="/contact" className="btn btn-primary">
            Get Started
          </Link>

          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

export default StartProjectSection;