'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Globe, Brain, Code2, GraduationCap, BarChart3, Sparkles, Zap, Shield, Users } from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: 'Chatbot Development',
    description: 'Intelligent conversational AI solutions using advanced NLP and machine learning. Custom chatbots for customer service, sales, and automation.',
    features: ['Natural Language Processing', 'Machine Learning Integration', 'Multi-platform Deployment', 'Analytics & Insights'],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-50 to-cyan-50',
    darkBgColor: 'from-blue-900/20 to-cyan-900/20'
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Modern, responsive websites and web applications built with cutting-edge technologies. From simple landing pages to complex e-commerce platforms.',
    features: ['React.js & Next.js', 'Node.js & Express.js', 'MongoDB & SQL', 'Responsive Design'],
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-50 to-pink-50',
    darkBgColor: 'from-purple-900/20 to-pink-900/20'
  },
  {
    icon: Brain,
    title: 'AI Consulting',
    description: 'Strategic AI/ML consulting to help businesses leverage data and machine learning for competitive advantage and operational efficiency.',
    features: ['AI Strategy Development', 'Machine Learning Models', 'Data Analysis & Insights', 'Predictive Analytics'],
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-50 to-emerald-50',
    darkBgColor: 'from-green-900/20 to-emerald-900/20'
  },
  {
    icon: Code2,
    title: 'Custom Software Development',
    description: 'Bespoke software solutions designed to solve your unique business challenges. Full-stack development with modern architectures.',
    features: ['Spring Boot & Java', 'Python Applications', 'Blockchain Solutions', 'API Development'],
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-50 to-red-50',
    darkBgColor: 'from-orange-900/20 to-red-900/20'
  },
  {
    icon: GraduationCap,
    title: 'CS/AI Education',
    description: 'Comprehensive training in Computer Science and Artificial Intelligence. From fundamentals to advanced concepts for students and professionals.',
    features: ['Programming Fundamentals', 'Data Structures & Algorithms', 'Machine Learning Concepts', 'Project-based Learning'],
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'from-indigo-50 to-blue-50',
    darkBgColor: 'from-indigo-900/20 to-blue-900/20'
  },
  {
    icon: BarChart3,
    title: 'Data Science Solutions',
    description: 'End-to-end data science services including data analysis, visualization, predictive modeling, and business intelligence solutions.',
    features: ['Data Analysis & Cleaning', 'Statistical Modeling', 'Data Visualization', 'Business Intelligence'],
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
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            What I Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Professional Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive solutions tailored to your business needs, delivered with expertise and innovation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className={`h-full bg-gradient-to-br ${service.bgColor} dark:${service.darkBgColor} rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Fast Delivery</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Quality Assured</span>
                  </div>
                </div>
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
              Ready to Transform Your Business?
            </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Let&apos;s discuss how AI and technology can drive your business forward. Get in touch for a free consultation.
              </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Users className="w-5 h-5 mr-2" />
              Start Your Project
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
