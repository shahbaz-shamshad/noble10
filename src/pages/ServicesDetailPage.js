


import React from 'react';
import AchievementSection from '../sections/AchievementSection';
import ServiceDetailCardSection from '../sections/ServiceDetailCardSection';
import AiDevelopmentSection from '../sections/AiDevelopmentSection'; 
import ExpertiseSection from '../sections/ExpertiseSection';
import DevelopmentProcessSection from '../sections/DevelopmentProcessSection';
import TechnologiesSection from '../sections/TechnologiesSection';
import ChooseUsSection from '../sections/ChooseUsSection';
import StartProjectSection from '../sections/StartProjectSection';

function ServicesDetailPage() {
  return (
    <div className="services-detail-wrapper">
      <AchievementSection />
      <ServiceDetailCardSection />
      <AiDevelopmentSection />  
      <ExpertiseSection />
      <DevelopmentProcessSection />
      <TechnologiesSection />
      <ChooseUsSection />
      <StartProjectSection />
    </div>
  );
}

export default ServicesDetailPage;