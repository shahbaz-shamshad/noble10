

import React from 'react';
import ChooseUsCard from '../components/ChooseUsCard';

function ChooseUsSection() {
  return (
    <section className="choose-us-section">
      <div className="container text-center">
        <h2 className="choose-us-heading">Why Choose Us</h2>
        <p className="choose-us-subtitle">
          We bring together expertise, innovation, and reliability
        </p>
      </div>

     
        <div className="choose-us-cards-grid">
          <ChooseUsCard
            title="Expert Team"
            description="Our team consists of experienced developers, designers, and project managers dedicated to delivering excellence."
          />
          <ChooseUsCard
            title="Proven Track Record"
            description="We have successfully delivered numerous projects across various industries and technologies."
          />
          <ChooseUsCard
            title="Customer-Centric"
            description="Your success is our priority. We ensure clear communication and timely delivery throughout the project."
          />
        </div>
   
    </section>
  );
}

export default ChooseUsSection;