'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Leaf, TrendingUp, Factory, ArrowRight } from 'lucide-react';

const projects = [
  {
    icon: TrendingUp,
    title: 'CodeON - AI-Powered Programming Guide',
    description: 'Full-stack web application with AI integration using Google Gemini LLM for generating post summaries and coding assistance.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Google Gemini'],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-50 to-cyan-50',
    darkBgColor: 'from-blue-900/20 to-cyan-900/20',
    link: '#',
    github: '#'
  },
  {
    icon: Leaf,
    title: 'EcoFind - Eco-friendly Product Predictor',
    description: 'NLP-based application using text vectorization and cosine similarity to identify eco-friendly products from large datasets.',
    technologies: ['Python', 'NLP', 'Streamlit', 'Scikit-learn'],
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-50 to-emerald-50',
    darkBgColor: 'from-green-900/20 to-emerald-900/20',
    link: '#',
    github: '#'
  },
  {
    icon: TrendingUp,
    title: 'Stock Market Price Predictor',
    description: 'Machine learning model using MACD and quantitative indicators for stock price prediction and trading strategy optimization.',
    technologies: ['Machine Learning', 'Quantitative Analysis', 'Statistical Modeling', 'Financial Algorithms'],
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50',
    darkBgColor: 'from-purple-900/20 to-pink-900/20',
    link: '#',
    github: '#'
  },
  {
    icon: Factory,
    title: 'Metal Recovery ML Model',
    description: 'Research publication on predictive modeling using machine learning for metal recovery optimization (Impact Factor: 6.1).',
    technologies: ['Machine Learning', 'Predictive Modeling', 'Statistical Analysis', 'Research'],
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-50 to-red-50',
    darkBgColor: 'from-orange-900/20 to-red-900/20',
    link: '#',
    github: '#'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            My Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-world solutions that demonstrate expertise and innovation in AI/ML and software development.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className={`h-full bg-gradient-to-br ${project.bgColor} dark:${project.darkBgColor} rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                <div className="flex items-start justify-between mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${project.color} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex space-x-2">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: techIndex * 0.1 }}
                      className={`px-3 py-1 bg-gradient-to-r ${project.color} text-white text-xs font-medium rounded-full shadow-md`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                
                <motion.a
                  href={project.link}
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200 group/link"
                >
                  View Project
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Have a Project in Mind?
            </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Let&apos;s collaborate to bring your ideas to life with cutting-edge technology and innovative solutions.
              </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Start Your Project
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
