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

  // ----------------------------
  // Auto-flipping avatar state
  // ----------------------------
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 4000); // flip every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-soft-blue via-white to-soft-yellow"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
      >
        {/* ----------------------------
            Auto-flip Avatar
        ---------------------------- */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="relative w-48 h-48 mx-auto perspective-1000">
            <motion.div
              className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {/* Front side — Image */}
              <div className="absolute inset-0 rounded-full overflow-hidden backface-hidden soft-shadow-lg">
                <img
                  src="/profile.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Back side — Video */}
              <div
                className="absolute inset-0 rounded-full overflow-hidden backface-hidden soft-shadow-lg"
                style={{ transform: "rotateY(180deg)" }}
              >
                <video
                  src="/profile-video.mp4"
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ----------------------------
            Typing Hero Text
        ---------------------------- */}
        <motion.div variants={itemVariants} className="mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-800">
            <span className="mr-3">Xin chào, I </span>
            <span className="gradient-text">
              <ReactTyped
                strings={["am Van", "build products",  "have fun"]}
                typeSpeed={60}
                backSpeed={40}
                backDelay={1200}
                loop={true} 
              />
            </span>
          </h1>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
