import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const PMProjects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [selected, setSelected] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Video-to-Quiz Maker",
      type: "Full-Stack Development",
      period: "2022 t0 present",
      color: "google-yellow",
      bgImage: "/project3.jpg",
      link: "https://www.loom.com/share/2c5ea6b213a940de97ce157e5d6a0115?sid=e61c1f7f-a014-4f7e-acc8-5a383668a6b0",
      responses: {
        skills: "Automation (Google API (Form, Drive, Sheet), Python), Open Source ML (Hugging Face), GitHub, Cursor. ",
        objective: " While running a Facebook page that shares e-learning materials and study hacks, I noticed that many parents enjoy downloading Google Drive folders full of English-learning videos -- usually taken from American TV shows or educational websites. But through conversations and comments, I realized they often struggle to keep their kids engaged; the children end up watching passively, and many parents don’t fully understand the content themselves. These Drives can contain anywhere from 10 to 300 short videos, which would take a huge amount of manual work to turn into something interactive. Plus, each quiz needs to be differentiated by purpose (vocabulary check, reflection, etc.) and by proficiency level. So, I built a service that automatically generates these quizzes, outputs them into a Google Sheet, and organizes everything back into Google Drive according to each quiz’s level and purpose…exactly how the parents want it.",
      }
    },
    {
      id: 2,
      title: "Data-driven Sustainability Game",
      type: "UI/UX Design",
      period: "2024",
      bgImage: "/project2.jpg",
      color: "google-green",
      bgColor: "soft-green",
      link: "https://example.com/project2",
      responses: {
        skills: "Figma, UX/UI, Game Design, Educational Psychology, User Research.",
        objective: "During a 24-hour NASA hackathon sprint, my team (a game designer, data analyst, and full-stack developer) and I (UI/UX designer) built an MVP game designed to serve as a virtual science lab for remote learners. The goal was to help students who couldn’t attend school in person learn about climate change and explore the natural world in their own local communities. My main contribution was designing a UI/UX prototype that was educational, intuitive, and gamified. I applied educational game design principles to merge addictive gameplay mechanics with learning pedagogies, creating an experience that motivates students to explore and learn rather than passively consume information.",
      }
    },
    {
      id: 3,
      title: "Impact Investing Classification Tool",
      type: "Product Management / Full Stack",
      period: "2025",
      bgImage: "/project3.jpg",
      color: "google-red",
      bgColor: "soft-pink",
      link: "https://example.com/project3",
      responses: {
        skills: "OpenAI API, Python, Data Pipelines, ESG Analytics, RESTful Integration, UI/UX for Data Tools, Stakeholder Management.",
        objective: "During the summer, I made it a habit to connect with high-impact decision makers through workshop events in Vietnam. Over coffee with a social impact (ESG) manager at Dragon Capital Investment, she mentioned that her team lacked technical support to identify ESG criteria (Environmental, Social, and Governance) across the companies they invested in, something that consumed a huge amount of time. Since I had worked on a similar automation project before (though with fewer compliance guardrails), I pitched an idea and timeline for a classification tool. She invited me to their office to refine the use case with her team of analysts and economists. Together, we iterated on prompt design, aligned it with their internal ESG framework, and tested the model’s reliability. I built the backend connecting OpenAI’s API with a custom confidence scoring system and compliance safeguards, then deployed it for a pilot run analyzing the next batch of company reports. Beyond development, I took ownership of user adoption: running demos, gathering feedback, and ensuring the tool felt intuitive and trustworthy her non-technical users.",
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
              className={`relative text-left bg-white rounded-2xl p-5 soft-shadow hover:shadow-lg transition-shadow overflow-hidden`}
              style={{
                backgroundImage: `url(${project.bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Overlay to darken and reduce opacity */}
              <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>

              {/* Content above overlay */}
              <div className="relative z-10">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${project.bgColor}`}>
                  <span className="text-gray-700">{project.type}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-gray-800 line-clamp-2">{project.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{project.period}</p>
                <div className="h-24 mt-3 rounded-xl bg-gray-100/40 flex items-center justify-center">
                  <span className="text-3xl">🎯</span>
                </div>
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

                {/* Skills */}
                  <div className="bg-warm-gray rounded-xl p-4 mb-4">
                  <h4 className="text-base font-semibold text-gray-800">Skills</h4>
                  <p className="text-gray-600">{selected.responses.skills}</p>
                </div>

                {/* Objective */}
                <div className="bg-warm-gray rounded-xl p-4 mb-4">
                  <h4 className="text-base font-semibold text-gray-800">Objective</h4>
                  <p className="text-gray-600">{selected.responses.objective}</p>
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
