
import React from 'react';

function ServiceDetailCardSection() {
  return (
    <section className="service-detail-cards">
     
        <div className="service-detail-cards-grid">
          <div className="stat-card">
            <div className="stat-number">22+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
    
    </section>
  );
}

export default ServiceDetailCardSection;