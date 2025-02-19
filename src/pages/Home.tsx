import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Products from "../components/Products";
import About from "../components/About";

const Home: React.FC = () => {
  return (
    <div className="home">
      <Hero />
      <Features />
      <Products />
      <About />
    </div>
  );
};

export default Home;
