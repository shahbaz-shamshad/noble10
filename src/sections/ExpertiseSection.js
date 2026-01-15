

import React from 'react';
import ExpertiseCard from '../components/ExpertiseCard';



function ExpertiseSection() {
  return (
    <section className="expertise-section">
    
        <div className="expertise-cards-grid">
          <ExpertiseCard
            logo="/images/Expertise1.png"
            title="Web Development"
            description="Building responsive, scalable web applications using cutting-edge technologies like React, Next.js, and Node.js. We focus on performance, security, and exceptional user experience."
            bullets={[
              "Full-stack Development",
              "Progressive Web Apps",
              "E-commerce Solutions",
              "Custom Web Applications"
            ]}
          />
          <ExpertiseCard
            logo="/images/Expertise2.png"
            title="MVP Development"
            description="Transform your ideas into market-ready products with our rapid MVP development services. We help validate your concept and get to market faster."
            bullets={[
              "Rapid Prototyping",
              "Market Validation",
              "Scalable Architecture",
              "Iterative Development"
            ]}
          />
          <ExpertiseCard
            logo="/images/Expertise3.png"
            title="Mobile Development"
            description="Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android platforms."
            bullets={[
              "iOS Development",
              "Android Development",
              "React Native",
              "Flutter Applications"
            ]}
          />
          <ExpertiseCard
            logo="/images/Expertise4.png"
            title="AI Agents Development"
            description="Cutting-edge AI agents that transform how your applications interact with users. Our agents can handle complex tasks, learn from interactions, and provide intelligent assistance."
            bullets={[
              "Custom AI Agents",
              "Process Automation",
              "Natural Language Processing",
              "Intelligent Assistants"
            ]}
          />
          <ExpertiseCard
            logo="/images/Expertise5.png"
            title="LLM Expertise"
            description="Leverage the power of Large Language Models to create intelligent, context-aware applications that transform user interactions."
            bullets={[
              "LLM Fine-tuning",
              "Custom Model Development",
              "Integration Services",
              "Prompt Engineering"
            ]}
          />
          <ExpertiseCard
            logo="/images/Expertise6.png"
            title="Testing and QA"
            description="Comprehensive testing services ensuring your applications meet the highest quality standards and perform flawlessly."
            bullets={[
              "Automated Testing",
              "Performance Testing",
              "Security Testing",
              "User Acceptance Testing"
            ]}
          />
        </div>
    
    </section>
  );
}

export default ExpertiseSection;