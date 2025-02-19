import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>欢迎来到我们的网站</h1>
        <p>这是一个简单的介绍文本</p>
        <button className="cta-button">了解更多</button>
      </div>
    </section>
  );
};

export default Hero; 