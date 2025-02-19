import React from "react";
import {
  RiShieldCheckLine,
  RiLockLine,
  RiFileShieldLine,
} from "react-icons/ri";

const Security: React.FC = () => {
  const securityFeatures = [
    {
      icon: <RiShieldCheckLine className="w-10 h-10 text-white/90" />,
      title: "数据加密",
      description: "采用银行级别加密技术，保护您的个人信息安全",
      bgColor: "bg-blue-500/90",
    },
    {
      icon: <RiLockLine className="w-10 h-10 text-white/90" />,
      title: "隐私保护",
      description: "严格遵守隐私政策，确保您的数据不会被泄露或滥用",
      bgColor: "bg-sky-500/90",
    },
    {
      icon: <RiFileShieldLine className="w-10 h-10 text-white/90" />,
      title: "合规运营",
      description: "持有合法经营资质，严格遵守相关法律法规",
      bgColor: "bg-cyan-500/90",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50/70 to-white">
      <div
        className="mb-8 bg-cover bg-center bg-no-repeat"
        style={{
          height: 400,
          backgroundImage: `url('https://cdn199.fanstudy.net/file/resource/5d3fad531dd3ceed47b48db21b213987/67b6022e9626d.png')`,
        }}
      />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">安全保障</h2>
          <p className="text-gray-500 text-center mb-12">
            为您的资金安全提供全方位保护
          </p>

          <div className="space-y-6">
            {securityFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-[1.02] transition-transform duration-300"
              >
                <div
                  className={`${feature.bgColor} p-6 flex items-center justify-center`}
                >
                  {feature.icon}
                </div>
                <div className="flex-1 p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500">{feature.description}</p>
                </div>
                <div className="p-6 hidden md:block">
                  <div
                    className={`w-2 h-12 ${feature.bgColor} rounded-full opacity-20`}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-gray-400">
              获得监管机构认证 · 符合行业标准 · 24/7 安全监控
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
