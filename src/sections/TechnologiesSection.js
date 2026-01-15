

import React, { useState } from 'react';
import TechnologyCard from '../components/TechnologyCard';


const technologies = {
  frontend: [
    { name: "Svelte", image: "/images/Expertise1.png" },
    { name: "React", image: "/images/Expertise1.png" },
    { name: "Next.js", image: "/images/Expertise1.png" },
    { name: "Node.js", image: "/images/Expertise1.png" },
    { name: "Typescript", image: "/images/Expertise1.png" },
    { name: "Python", image: "/images/Expertise1.png" },
  ],
  backend: [
    { name: "React Native", image: "/images/Expertise2.png" },
    { name: "Flutter", image: "/images/Expertise2.png" },
    { name: "Swift", image: "/images/Expertise2.png" },
    { name: "Kotlin", image: "/images/Expertise2.png" },
  ],
  mobile: [
    { name: "TensorFlow", image: "/images/Expertise3.png" },
    { name: "Pytorch", image: "/images/Expertise3.png"  },
    { name: "OpenAI", image: "/images/Expertise3.png"  },
    { name: "Langchain", image: "/images/Expertise3.png"  },
    { name: "HuggingFace", image: "/images/Expertise3.png"  },
  ],
  devops: [
    { name: "AWS", image: "/images/Expertise4.png"  },
    { name: "Azure", image: "/images/Expertise4.png"  },
    { name: "Google Cloud", image: "/images/Expertise4.png"  },
    { name: "Docker", image: "/images/Expertise4.png"  },
    { name: "Kubernetes", image: "/images/Expertise4.png"  },
  ],
};

function TechnologiesSection() {
  const [activeTab, setActiveTab] = useState('frontend');

  const tabs = [
    { key: 'frontend', label: 'Web' },
    { key: 'backend', label: 'Mobile' },
    { key: 'mobile', label: 'AI/ML' },
    { key: 'devops', label: 'Cloud' },
  ];

  return (
    <section className="technologies-section">
      <div className="text-center">
        <h2 className="technologies-heading">Technologies We Use</h2>
        <p className="technologies-subtitle">
          We leverage cutting-edge technologies to build robust solutions
        </p>

        <div className="technologies-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`technology-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

      
        <div className="technologies-grid">
          {technologies[activeTab].map((tech, index) => (
            <TechnologyCard
              key={index}
              image={tech.image}
              name={tech.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechnologiesSection;