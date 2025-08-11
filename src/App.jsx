import { useState } from "react";
import "./App.css";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import { BrowserRouter } from "react-router";
import Partner from "./Component/Partner";
import Purpose from "./Component/Purpose";
import Features from "./Component/Features";
import Shedule from "./Component/Shedule";
import Stats from "./Component/Stats";
import Pricing from "./Component/Pricing";
import Services from "./Component/Services";
import Testimonial from "./Component/Testimonial";
import Newsletter from "./Component/Newsletter";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Hero />
        <Partner />
        <Purpose />
        <Features />
        <Shedule />
        <Stats />
        <Pricing />
        <Services />
        <Testimonial />
        <Newsletter />
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
