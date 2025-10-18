import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ReactTyped } from 'react-typed';

const Hero = () => {
  const carouselTexts = [
    'a life-cycle product manager',
    'a full-stack developer',
    'a storytelling enthusiast',
  ];

  const scrollToNext = () => {
    const element = document.getElementById('internship');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.3, staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-soft-blue via-white to-soft-yellow"
    >
      {/* Background and avatar code stays unchanged */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
      >
        {/* Avatar */}
        <motion.div variants={itemVariants} className="mb-8">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-32 h-32 mx-auto bg-gradient-to-br from-google-blue to-google-red rounded-full flex items-center justify-center soft-shadow-lg floating"
          >
            <span className="text-4xl font-bold text-white">V</span>
          </motion.div>
        </motion.div>

        {/* Static + typing line */}
        <motion.div variants={itemVariants} className="mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-800">
            <span className="mr-3">Xin chào, I </span>
            <span className="gradient-text">
            <ReactTyped
         strings={["am Van", "tell stories",  "manage products", "build AI tools"]}
         typeSpeed={60}
         backSpeed={40}
         backDelay={1200}
         loop={true} 
/>
            </span>
          </h1>
        </motion.div>

        {/* Scroll nudge stays unchanged */}
      </motion.div>
    </section>
  );
};

export default Hero;
