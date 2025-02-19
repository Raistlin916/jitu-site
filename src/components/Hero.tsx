import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      className="hero min-h-screen bg-center text-white relative"
      style={{
        backgroundImage:
          "url('https://cdn199.fanstudy.net/file/resource/2a5e0beeb4c0df6a352bbb707cc11bad/67b5efe940529.png')",
        backgroundSize: "cover"
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50">
        <div className="container mx-auto px-4 py-32 relative">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-6">智能金融科技服务平台</h1>
            <p className="text-xl mb-8">依托先进技术，提供安全便捷的金融服务</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
