

import React from 'react';
import ProcessCard from '../components/ProcessCard';


function DevelopmentProcessSection() {
  return (
    <section className="development-process-section">
      <div className="container text-center">
        <h2 className="process-section-heading">Our Development Process</h2>
        <p className="process-section-subtitle">
          We follow a structured approach to ensure successful project delivery
        </p>
      </div>

      <div className="container">
        <div className="process-cards-grid">
          <ProcessCard
            image="/images/Expertise1.png"
            title="Discovery"
            description="We begin with a thorough analysis of your requirements and objectives to create a comprehensive project roadmap."
          />
          <ProcessCard
            image="/images/Expertise2.png"
            title="Planning"
            description="Our team develops detailed specifications and project timelines to ensure efficient delivery."
          />
          <ProcessCard
            image="/images/Expertise3.png"
            title="Development"
            description="We follow agile methodologies with regular updates and iterations based on your feedback."
          />
          <ProcessCard
            image="/images/Expertise4.png"
            title="Delivery"
            description="Final testing, deployment, and handover with comprehensive documentation and support."
          />
        </div>
      </div>
    </section>
  );
}

export default DevelopmentProcessSection;