import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BeeTrail from './components/BeeTrail';
import BuzzBackground from './components/BuzzBackground';
import Internship from './components/Internship';
import PMProjects from './components/PMProjects';
import Skills from './components/Skills';
import Blog from './components/Blog';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <BuzzBackground />

      {/* Navbar goes on top */}
      <Navbar />

      {/* Your existing site content */}
      <Hero />
      <Internship />
      <PMProjects />  {/* This is now your "What I Build" section */}
      {/* <Skills /> */}
      <Blog />
      <Footer />
    </div>
  );
}

export default App;
