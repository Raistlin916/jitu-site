import React from 'react';
import './Features.css';

const Features: React.FC = () => {
  return (
    <section className="features">
      <h2>我们的特色</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>专业投资管理</h3>
          <p>由经验丰富的投资团队提供专业的资产配置和投资组合管理服务，确保您的投资安全且收益稳健。</p>
        </div>
        <div className="feature-card">
          <h3>个性化理财方案</h3>
          <p>根据您的风险承受能力、投资目标和理财需求，量身定制专属的理财解决方案。</p>
        </div>
        <div className="feature-card">
          <h3>全天候风控系统</h3>
          <p>采用先进的风险管理系统，实时监控市场风险，保障客户资产安全。</p>
        </div>
        <div className="feature-card">
          <h3>一站式金融服务</h3>
          <p>提供投资理财、保险规划、税务咨询等综合金融服务，满足您的各类理财需求。</p>
        </div>
        <div className="feature-card">
          <h3>智能数字平台</h3>
          <p>便捷的线上交易平台，支持随时查看投资组合、进行资产配置调整。</p>
        </div>
        <div className="feature-card">
          <h3>专属客户服务</h3>
          <p>配备专业的客户经理，为您提供一对一的贴心服务与投资咨询。</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
