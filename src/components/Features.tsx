import React from 'react';

const Features: React.FC = () => {
  return (
    <section className="features">
      <h2>我们的特色</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>特色 1</h3>
          <p>特色描述</p>
        </div>
        <div className="feature-card">
          <h3>特色 2</h3>
          <p>特色描述</p>
        </div>
        <div className="feature-card">
          <h3>特色 3</h3>
          <p>特色描述</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
