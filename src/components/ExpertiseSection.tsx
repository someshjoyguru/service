'use client';

import { motion } from 'framer-motion';
import { Sparkles, Code2, Brain, Database, Cloud, BarChart3 } from 'lucide-react';

const expertiseCategories = [
  {
    icon: Code2,
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'C/C++', 'Solidity'],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-50 to-cyan-50',
    darkBgColor: 'from-blue-900/20 to-cyan-900/20'
  },
  {
    icon: Brain,
    title: 'Machine Learning & AI',
    skills: ['Deep Learning', 'NLP', 'Scikit-learn', 'TensorFlow', 'Predictive Modeling'],
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50',
    darkBgColor: 'from-purple-900/20 to-pink-900/20'
  },
  {
    icon: Code2,
    title: 'Web Technologies',
    skills: ['React.js', 'Node.js', 'Next.js', 'Express.js', 'Spring Boot'],
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-50 to-emerald-50',
    darkBgColor: 'from-green-900/20 to-emerald-900/20'
  },
  {
    icon: Database,
    title: 'Databases & Tools',
    skills: ['MongoDB', 'SQL', 'PostgreSQL', 'Redis', 'Docker'],
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-50 to-red-50',
    darkBgColor: 'from-orange-900/20 to-red-900/20'
  },
  {
    icon: BarChart3,
    title: 'Data Science',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Tableau'],
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'from-indigo-50 to-blue-50',
    darkBgColor: 'from-indigo-900/20 to-blue-900/20'
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Google Cloud', 'Git', 'CI/CD', 'Kubernetes'],
    color: 'from-teal-500 to-green-500',
    bgColor: 'from-teal-50 to-green-50',
    darkBgColor: 'from-teal-900/20 to-green-900/20'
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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Technical Skills
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive skills across modern technologies and frameworks, continuously evolving with industry trends.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {expertiseCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <div className={`h-full bg-gradient-to-br ${category.bgColor} dark:${category.darkBgColor} rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.1 }}
                      className={`px-4 py-2 bg-gradient-to-r ${category.color} text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 rounded-3xl p-8 border border-gray-100 dark:border-gray-700">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Continuous Learning & Growth
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                I stay updated with the latest technologies and best practices to deliver cutting-edge solutions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">AI/ML Focus</h4>
                <p className="text-gray-600 dark:text-gray-400">Specialized in machine learning and artificial intelligence solutions</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Code2 className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Full-Stack Development</h4>
                <p className="text-gray-600 dark:text-gray-400">End-to-end development from frontend to backend systems</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Data-Driven Solutions</h4>
                <p className="text-gray-600 dark:text-gray-400">Leveraging data analytics for informed decision making</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
