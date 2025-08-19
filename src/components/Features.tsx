import React from 'react';

const features = [
  {
    title: '资深团队护航',
    desc:
      '由经验丰富的工程团队全程陪伴，保障项目稳定落地与品质交付。',
  },
  {
    title: '专属方案定制',
    desc: '依据业务情境量身规划技术路线，打造匹配度更高的解决方案。',
  },
  {
    title: '全时技术响应',
    desc: '建立快速反馈机制，重要事项即时响应，确保进度与质量。',
  },
  {
    title: '全流程技术服务',
    desc: '覆盖咨询、设计、研发、集成与运维的端到端服务体系。',
  },
  {
    title: '智能协作平台',
    desc: '线上化需求与进度协作，信息透明可追溯，过程可视化。',
  },
  {
    title: '专属顾问服务',
    desc: '配备技术顾问一对一跟进，提供长期、稳定、持续的支持。',
  },
];

const Features: React.FC = () => {
  return (
    <section className="relative py-24" id="features">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-50 via-white to-white" />
      <div className="relative">
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">Highlights</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">核心能力亮点</h2>
          <p className="mt-3 text-gray-500">强调价值、速度与质量，以工程化方法达成业务目标。</p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-1/2 top-0 -ml-px h-full w-px bg-gradient-to-b from-sky-200 via-gray-200 to-cyan-200" />
          <ul className="space-y-10">
            {features.map((f, i) => (
              <li key={i} className={`grid grid-cols-1 md:grid-cols-2 gap-6 items-start ${i % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'}`}>
                <div className="md:text-right">
                  <div className="inline-flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-white font-semibold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">{f.title}</h3>
                  </div>
                  <p className="mt-3 text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
                <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-100 shadow-sm">
                  <div className="h-28 rounded-xl bg-gradient-to-r from-sky-50 to-cyan-50 ring-1 ring-inset ring-sky-100" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Features;
