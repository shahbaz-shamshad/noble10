

import React from 'react';
import CollaborationCard from '../components/CollaborationCard';

function CollaborationsSection() {
  return (
    <section className="full-width collaborations-section">
      <div className="container text-center">
        <h2>Our Collaborations</h2>
        <p>We're proud to work with global organizations</p>

        <div className="collaborations-grid">
          
          <CollaborationCard>
            <div className="card-image-wrapper">
              <img src="/images/United Nations.png" alt="United Nations" className="card-image" />
            </div>
            <div className="card-heading-wrapper text-gray-800 font-bold text-xl mb-2">
              United Nations
            </div>
            <div className="card-paragraph-wrapper text-gray-600">
              Nobel10 services are available on the United Nations global marketplace for World Bank, Asian Development Bank, WHO projects, and other international entities. UNGM# 895473
            </div>
          </CollaborationCard>

      
          <CollaborationCard isSmall>
             <div className="card-image-wrapper">
              <img src="/images/NATO.png" alt="United Nations" className="card-image" />
            </div>
            <div className="card-heading-wrapper text-gray-800 font-bold text-xl mb-2">
              NATO
            </div>
            <div className="card-paragraph-wrapper text-gray-600">
              Dedicated to providing and ensuring the highest quality of services, Nobel10 Technologies is a NATO registered commercial entity. Commercial NCAGE: SNAG2
            </div>
          </CollaborationCard>
        </div>
      </div>
    </section>
  );
}

export default CollaborationsSection;