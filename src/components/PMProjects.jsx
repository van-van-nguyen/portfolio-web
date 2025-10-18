import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const PMProjects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [selected, setSelected] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform Redesign",
      type: "Product Management",
      period: "2023",
      color: "google-yellow",
      bgColor: "soft-yellow",
      link: "https://example.com/project1",
      responses: {
        objective: "To improve conversion rates and user satisfaction by redesigning the e-commerce platform's user experience.",
        skills: "User research, A/B testing, data analysis, stakeholder management, product roadmap planning, UX design collaboration."
      }
    },
    {
      id: 2,
      title: "Mobile App Development",
      type: "Full-Stack Development",
      period: "2022-2023",
      color: "google-green",
      bgColor: "soft-green",
      link: "https://example.com/project2",
      responses: {
        objective: "To create a mobile app that helps users manage their daily tasks efficiently while maintaining a delightful user experience.",
        skills: "React Native, Node.js, MongoDB, Firebase, app store optimization, user testing, performance optimization."
      }
    },
    {
      id: 3,
      title: "Data Analytics Dashboard",
      type: "Technical Product",
      period: "2023",
      color: "google-red",
      bgColor: "soft-pink",
      link: "https://example.com/project3",
      responses: {
        objective: "To create an intuitive dashboard that helps teams make data-driven decisions without needing technical expertise.",
        skills: "Data visualization, SQL, Python, stakeholder interviews, product requirements, technical architecture, user training."
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.2, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="what-i-build" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-gray">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            <span className="gradient-text">What I Build</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.button
              key={project.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(project)}
              className={`text-left bg-white rounded-2xl p-5 soft-shadow hover:shadow-lg transition-shadow`}
            >
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${project.bgColor}`}>
                <span className="text-gray-700">{project.type}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-gray-800 line-clamp-2">{project.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{project.period}</p>
              <div className="h-24 mt-3 rounded-xl bg-gray-100 flex items-center justify-center">
                <span className="text-3xl">🎯</span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/30" onClick={() => setSelected(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-3xl max-h-[80vh] bg-white rounded-2xl p-6 soft-shadow flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{selected.title}</h3>
                  <p className="text-sm text-gray-500">{selected.type} • {selected.period}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="overflow-y-auto mt-6 pr-2 flex-1">
                {/* Objective */}
                <div className="bg-warm-gray rounded-xl p-4 mb-4">
                  <h4 className="text-base font-semibold text-gray-800">Objective</h4>
                  <p className="text-gray-600">{selected.responses.objective}</p>
                </div>

                {/* Skills */}
                <div className="bg-warm-gray rounded-xl p-4 mb-4">
                  <h4 className="text-base font-semibold text-gray-800">Skills</h4>
                  <p className="text-gray-600">{selected.responses.skills}</p>
                </div>

                {/* External link button */}
                <div className="mt-4">
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-google-blue text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors text-center w-full text-lg"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PMProjects;
