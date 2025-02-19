import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Products from "../components/Products";
import About from "../components/About";
import Security from "../components/Security";
import Header from "../components/Header";

const Home: React.FC = () => {
  return (
    <div className="bg-gray-100 pt-11">
      <Header />
      <Hero />
      <div className="home">
        <Features />
        <Products />
        <Security />
        <About />
      </div>
    </div>
  );
};

export default Home;
