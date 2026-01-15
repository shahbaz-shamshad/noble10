

import React from 'react';
import AiDevelopmentCard from '../components/AiDevelopmentCard';

function AiDevelopmentSection() {
  return (
    <section className="ai-development-section">
      <div className="full-width-content text-center">
        <h2 className="ai-section-heading">AI Agents Development</h2>
        <p className="ai-section-subtitle">
          Transform your applications with intelligent AI agents that understand, learn, and evolve
        </p>
      </div>

      <div className="full-width-content">
        <div className="ai-cards-grid">
          <AiDevelopmentCard
            title="Customer Service Agent"
            description="24/7 intelligent support handling customer inquiries, processing requests, and managing tickets"
            bullets={[
              "Multi-language support",
              "Context-aware responses",
              "Ticket categorization",
              "Sentiment analysis"
            ]}
          />
          <AiDevelopmentCard
            title="Research Assistant"
            description="AI-powered agent that helps analyze documents, extract insights, and compile research findings"
            bullets={[
              "Document analysis",
              "Data extraction",
              "Summary generation",
              "Citation management"
            ]}
          />
          <AiDevelopmentCard
            title="Sales Assistant"
            description="Intelligent agent that qualifies leads, schedules meetings, and provides product recommendations"
            bullets={[
              "Lead qualification",
              "Meeting scheduling",
              "Product matching",
              "Follow-up automation"
            ]}
          />
          <AiDevelopmentCard
            title="Content Creator"
            description="AI agent that helps generate, optimize, and manage content across platforms"
            bullets={[
              "Content generation",
              "SEO optimization",
              "Social media management",
              "Content scheduling"
            ]}
          />
        </div>
      </div>
    </section>
  );
}

export default AiDevelopmentSection;