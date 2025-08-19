import React from "react";
import { RiShieldCheckLine, RiLockLine, RiFileShieldLine } from "react-icons/ri";

const Security: React.FC = () => {
  const securityFeatures = [
    {
      icon: <RiShieldCheckLine className="w-10 h-10 text-white/90" />,
      title: "安全加密",
      description: "采用业界通行的高等级加密算法，确保数据在传输与存储中的安全性",
      bgColor: "bg-violet-600/90",
    },
    {
      icon: <RiLockLine className="w-10 h-10 text-white/90" />,
      title: "隐私守护",
      description: "基于最小化原则收集与使用数据，严格控制权限与可见范围",
      bgColor: "bg-fuchsia-600/90",
    },
    {
      icon: <RiFileShieldLine className="w-10 h-10 text-white/90" />,
      title: "合规与治理",
      description: "遵循相关法律法规与行业标准，建立持续改进的安全治理体系",
      bgColor: "bg-indigo-600/90",
    },
  ];

  return (
    <section className="py-24 bg-gray-50" id="security">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-700 ring-1 ring-inset ring-cyan-200">Security</span>
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">安全与合规保障</h2>
          <p className="mt-2 text-gray-500">多维度防护体系覆盖数据全生命周期，守护企业与用户权益。</p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className={`${feature.bgColor} rounded-t-2xl p-6 flex items-center justify-center`}>{feature.icon}</div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-1 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-gray-400">符合相关行业规范 · 分级保护策略 · 7×24 持续监测</p>
      </div>
    </section>
  );
};

export default Security;
