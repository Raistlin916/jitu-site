import React from "react";
import About from "../components/About";
import Features from "../components/Features";
import Header from "../components/Header";
import Hero from "../components/Hero";
import NameService from "../components/NameService";
import Products from "../components/Products";
import Security from "../components/Security";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  return (
    <NameService.Provider>
      <div className="bg-gray-50 pt-16">
        <Header />
        {/* 新结构顺序：首页简介 → 关于我们 → 安全合规 → 服务与产品 → 能力亮点 → 页脚 */}
        <Hero />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <About />
          <Security />
          <Products />
          <Features />
        </div>
        <Footer />
      </div>
    </NameService.Provider>
  );
};

export default Home;
