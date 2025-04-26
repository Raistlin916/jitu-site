import React from 'react';
import './Features.css';

const Features: React.FC = () => {
  return (
    <section className="features">
      <h2>我们的特色</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>专业团队支持</h3>
          <p>由经验丰富的技术团队提供专业的技术支持和开发服务，确保您的项目高质量完成。</p>
        </div>
        <div className="feature-card">
          <h3>定制化解决方案</h3>
          <p>根据您的业务需求和技术要求，量身定制专属的技术解决方案。</p>
        </div>
        <div className="feature-card">
          <h3>全天候技术支持</h3>
          <p>采用先进的技术支持系统，实时响应客户需求，保障项目顺利推进。</p>
        </div>
        <div className="feature-card">
          <h3>一站式技术服务</h3>
          <p>提供技术开发、技术咨询、技术转让等综合技术服务，满足您的各类技术需求。</p>
        </div>
        <div className="feature-card">
          <h3>智能技术平台</h3>
          <p>便捷的线上服务平台，支持随时查看项目进度、进行需求调整。</p>
        </div>
        <div className="feature-card">
          <h3>专属技术服务</h3>
          <p>配备专业的技术顾问，为您提供一对一的贴心服务与技术咨询。</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
