// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Menu from "../components/Menu";
import WhyChooseUs from "../components/WhyChooseUs";
import Chefs from "../components/Chefs";
import Contact from "../components/Contact";

export default function Home() {
  ///////////////////////////////////////////////
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <WhyChooseUs />
      <Chefs />
      {/* <Contact /> */}
    </>
    ///////////////////////////////////////////////
  );
}

