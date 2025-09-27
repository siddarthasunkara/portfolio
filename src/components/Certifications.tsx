import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const certifications = [
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      description: "Foundation in AWS cloud services, security, and architecture principles.",
      link: "https://aws.amazon.com/certification/",
      color: "from-orange-500 to-yellow-500"
    },
    {
      title: "JavaScript (Intermediate)",
      issuer: "HackerRank",
      date: "2023",
      description: "Advanced JavaScript concepts, algorithms, and problem-solving skills.",
      link: "https://www.hackerrank.com/",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2022",
      description: "HTML5, CSS3, responsive design principles, and accessibility standards.",
      link: "https://www.freecodecamp.org/",
      color: "from-blue-500 to-purple-500"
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="certifications" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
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
            Certifications
          </motion.h2>
          <motion.div 
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"
          />
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Continuous learning and professional development through industry-recognized certifications.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={itemVariants}
              className="group glass-card p-6 rounded-2xl border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 relative overflow-hidden"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.color} opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 bg-gradient-to-br ${cert.color} bg-opacity-20 rounded-lg`}>
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm text-gray-400 font-medium">{cert.date}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {cert.title}
                </h3>
                
                <p className="text-cyan-400 font-semibold mb-3 text-sm">
                  {cert.issuer}
                </p>
                
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {cert.description}
                </p>

                <motion.a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors duration-300 group/link"
                  whileHover={{ x: 5 }}
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Experience Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20"
        >
          <motion.div 
            variants={itemVariants}
            className="glass-card p-8 rounded-2xl border border-cyan-500/20"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Hands-on Projects & Self-Learning
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div variants={itemVariants} className="space-y-4">
                <h4 className="text-lg font-semibold text-cyan-400">Project Development</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Built 15+ full-stack web applications
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Implemented AI integrations with OpenAI API
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Deployed applications on AWS and Vercel
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Collaborated on open-source projects
                  </li>
                </ul>
              </motion.div>
              
              <motion.div variants={itemVariants} className="space-y-4">
                <h4 className="text-lg font-semibold text-cyan-400">Technical Skills</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Modern React with TypeScript
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Node.js and Express.js backends
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Database design and optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    Cloud deployment and DevOps
                  </li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;