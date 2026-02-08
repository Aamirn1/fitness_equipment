import React from 'react';
import ScrollReveal from './ScrollReveal';

const FeatureSection = ({ features = [
  { title: "Peak Performance", desc: "Engineered for maximum output and durability." },
  { title: "Smart Integration", desc: "Seamlessly connects with your favorite fitness apps." },
  { title: "Pro-Grade Build", desc: "Commercial quality materials for home use." }
] }) => {
  return (
    <section className="feature-reveal-section">
      <div className="container">
        <h2 className="section-title text-center" style={{ marginBottom: '4rem' }}>
          Next-Gen <span className="text-accent">Technology</span>
        </h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={index * 200}>
              <div className="feature-item">
                <div className="feature-number">{index + 1}</div>
                <div className="feature-card glass">
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
