

import React from 'react';
import ServiceCard from '../components/ServiceCard';

function ServicesSection() {
  return (
    <section className="full-width services-section">
      <div className="container text-center">
        <h2>Our Services</h2>
        <p>We deliver complete solutions with innovative and state-of-the-art technologies</p>

        <div className="services-grid">
          <ServiceCard
            icon="🤖"
            title="AI Agents Development"
            description="Custom AI agents development using cutting-edge technologies"
          />
          <ServiceCard
            icon="🌐"
            title="Web Development"
            description="Responsive, high-performance web applications using modern frameworks and technologies"
          />
          <ServiceCard
            icon="📱"
            title="Mobile Development"
            description="Native and cross-platform mobile applications for iOS and Android"
          />
          <ServiceCard
            icon="🎨"
            title="UI/UX Design"
            description="User-centered design that delivers exceptional digital experiences"
          />
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;