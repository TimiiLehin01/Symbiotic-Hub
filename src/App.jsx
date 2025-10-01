import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import FlowDiagram from "./components/FlowDiagram";
import Playbook from "./components/Playbook";
import FAQ from "./components/FAQ";
import Glossary from "./components/Glossary";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <section className="container">
          <Features />
        </section>
        <section className="container">
          <FlowDiagram />
        </section>
        <section className="container">
          <Playbook />
        </section>
        <section className="container">
          <FAQ />
        </section>
        <section className="container">
          <Glossary />
        </section>
      </main>
      <Footer />
    </div>
  );
}
