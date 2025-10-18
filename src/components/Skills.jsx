import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            <span className="gradient-text">My Skills</span>
          </h2>
          
          {/* Placeholder Container */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-soft-blue rounded-2xl p-12 soft-shadow"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-google-blue/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">🛠️</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Skills Section Coming Soon
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                This section will showcase my technical skills, tools, and technologies 
                I work with. Stay tuned for updates!
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
