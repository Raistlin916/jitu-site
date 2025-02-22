import React from "react";
import NameService from "./NameService";

const Hero: React.FC = () => {
  const { name } = NameService.useContainer();

  return (
    <section
      className="relative w-full bg-black min-h-[600px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn199.fanstudy.net/file/resource/2a5e0beeb4c0df6a352bbb707cc11bad/67b5efe940529.png')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10" />

      <div className="relative z-20 container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            {name}智能金融科技服务平台
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            依托先进技术，提供安全便捷的金融服务
          </p>
          <p className="text-base md:text-lg mb-8 text-gray-300">
            运用人工智能和大数据技术，为您提供专业的信贷评估和匹配服务。
            我们致力于打造透明、高效的普惠金融生态系统，让每个人都能享受优质的金融服务。
          </p>
          <div className="text-sm md:text-base text-gray-400">
            <p>专业风控 · 快速审批 · 安全可靠 · 优质服务</p>
            <p className="mt-2">
              已服务超过100万用户 · 获得国家级金融科技创新奖
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
