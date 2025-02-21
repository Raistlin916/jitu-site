import React from "react";
import About from "../components/About";
import Features from "../components/Features";
import Header from "../components/Header";
import Hero from "../components/Hero";
import NameService from "../components/NameService";
import Products from "../components/Products";
import Security from "../components/Security";

const Home: React.FC = () => {
  return (
    <NameService.Provider>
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
    </NameService.Provider>
  );
};

export default Home;
