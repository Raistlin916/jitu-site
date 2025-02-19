import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Products from "../components/Products";
import About from "../components/About";
import Header from "../components/Header";
const Home: React.FC = () => {
  return (
    <div className="home">
      <Header />
      <Hero />
      <Features />
      <Products />
      <About />
    </div>
  );
};

export default Home;
