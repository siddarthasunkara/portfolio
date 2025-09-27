import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Zap } from 'lucide-react';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce application with React, Node.js, MongoDB, and Stripe integration. Features include user authentication, product management, shopping cart, and secure payments.",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      github: "https://github.com/johndoe/ecommerce",
      live: "https://ecommerce-demo.vercel.app",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "AI Chat Assistant",
      description: "Intelligent chatbot powered by OpenAI GPT API with real-time messaging, conversation history, and smart responses. Built with React and Firebase for scalable performance.",
      tech: ["React", "OpenAI API", "Firebase", "TypeScript", "Framer Motion"],
      github: "https://github.com/johndoe/ai-chat",
      live: "https://ai-chat-demo.vercel.app",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with drag-and-drop functionality, real-time updates, team collaboration, and advanced analytics dashboard.",
      tech: ["React", "Express.js", "PostgreSQL", "Socket.io", "Redux"],
      github: "https://github.com/johndoe/taskmanager",
      live: "https://taskmanager-demo.vercel.app",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with location-based forecasts, interactive maps, weather alerts, and personalized recommendations using multiple weather APIs.",
      tech: ["React", "Weather API", "Leaflet.js", "Chart.js", "PWA"],
      github: "https://github.com/johndoe/weather-app",
      live: "https://weather-demo.vercel.app",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects" className="py-20 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"
          />
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Here are some of my recent projects that showcase my skills in full-stack development, 
            AI integration, and modern web technologies.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group glass-card p-6 rounded-2xl border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center`}>
                  <Zap className="w-16 h-16 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 text-sm bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 text-white rounded-lg transition-colors duration-300 group/btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github className="w-4 h-4 group-hover/btn:text-cyan-400 transition-colors" />
                  Code
                </motion.a>
                
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg transition-colors duration-300 group/btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;