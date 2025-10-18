import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Blog = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const blogPosts = [
    {
      id: 1,
      title: "The Art of Building Products That Matter",
      excerpt: "Reflecting on my journey from developer to product manager, and the lessons I've learned about creating products that truly serve users.",
      date: "December 2023",
      readTime: "5 min read",
      category: "Product Management",
      color: "google-blue",
      bgColor: "soft-blue",
      link: "#"
    },
    {
      id: 2,
      title: "Why I Chose to Learn Both Code and Product",
      excerpt: "The story of how I discovered that the best product managers are those who understand both the technical and business sides of building software.",
      date: "November 2023",
      readTime: "7 min read",
      category: "Career",
      color: "google-green",
      bgColor: "soft-green",
      link: "#"
    },
    {
      id: 3,
      title: "Lessons from My First Startup Experience",
      excerpt: "What I learned about rapid iteration, user feedback, and wearing multiple hats during my time at a fast-growing startup.",
      date: "October 2023",
      readTime: "6 min read",
      category: "Startup Life",
      color: "google-red",
      bgColor: "soft-pink",
      link: "#"
    },
    {
      id: 4,
      title: "The Future of Product Development",
      excerpt: "My thoughts on how AI and new technologies will shape the way we build and manage products in the coming years.",
      date: "September 2023",
      readTime: "8 min read",
      category: "Technology",
      color: "google-yellow",
      bgColor: "soft-yellow",
      link: "#"
    },
    {
      id: 5,
      title: "Building Inclusive Products",
      excerpt: "How I approach accessibility and inclusivity in product design, and why it's not just the right thing to do—it's good business.",
      date: "August 2023",
      readTime: "4 min read",
      category: "Design",
      color: "google-blue",
      bgColor: "soft-blue",
      link: "#"
    },
    {
      id: 6,
      title: "My Internship Journey: From Google to Microsoft",
      excerpt: "A behind-the-scenes look at my experiences interning at two of the world's largest tech companies, and what I learned from each.",
      date: "July 2023",
      readTime: "9 min read",
      category: "Career",
      color: "google-green",
      bgColor: "soft-green",
      link: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-gray">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            <span className="gradient-text">The Stories I Tell</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={itemVariants} className="perspective-1000">
              <div className="relative h-full [transform-style:preserve-3d] group">
                <div className={`bg-${post.bgColor} rounded-2xl p-6 soft-shadow transition-transform duration-500 [backface-visibility:hidden] group-hover:[transform:rotateY(180deg)]`}>
                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium text-${post.color} bg-white/50`}>
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <a href={post.link} className={`absolute inset-0 rounded-2xl p-6 bg-white flex flex-col justify-center items-center text-${post.color} transition-transform duration-500 [transform:rotateY(180deg)] [backface-visibility:hidden] group-hover:[transform:rotateY(360deg)]`}>
                  <span className="text-lg font-semibold mb-2">Read more</span>
                  <span className="text-sm opacity-80">Open story →</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-16"
      >
        <div className="bg-gray-50 rounded-2xl p-8 soft-shadow">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Want to read more stories?
          </h3>
          <p className="text-gray-600 mb-6">
            
          </p>
          <div className="flex justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/vananhnguyen126/" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-google-blue to-google-red text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Subscribe on LinkedIn
            </motion.a>
          </div>
        </div>
      </motion.div>

      </div>
    </section>
  );
};

export default Blog;


