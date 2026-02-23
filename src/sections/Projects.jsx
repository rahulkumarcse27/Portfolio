import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "Breast Cancer Detection",
      description:
        "Machine learning model that predicts whether a tumor is malignant or benign using medical datasets with high accuracy and optimized preprocessing.",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
      github: "#",
      featured: true,
    },
    {
      title: "Leaf Disease Detection",
      description:
        "Deep learning based CNN model for plant leaf disease classification to support smart and automated agriculture systems.",
      tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
      github: "#",
    },
    {
      title: "Face Recognition Attendance System",
      description:
        "AI-powered real-time face recognition attendance system for automated student tracking and smart classroom management.",
      tech: ["Python", "OpenCV", "Face Recognition", "NumPy"],
      github: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-white py-20 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-80 h-80 bg-indigo-500 opacity-20 blur-3xl rounded-full top-20 left-20"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 w-full relative z-10">
        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-20"
        >
          My <span className="text-pink-500">Projects</span>
        </motion.h2>

        {/* CENTERED GRID */}
        <div className="flex flex-wrap justify-center gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className={`w-full sm:w-[340px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-pink-500 transition duration-300 ${
                project.featured ? "ring-2 ring-pink-500" : ""
              }`}
            >
              {/* FEATURED BADGE */}
              {project.featured && (
                <span className="text-xs bg-pink-500 px-3 py-1 rounded-full">
                  ⭐ Featured
                </span>
              )}

              {/* IMAGE PLACEHOLDER */}
              <div className="h-40 bg-gradient-to-r from-pink-500/20 to-indigo-500/20 rounded-2xl my-4"></div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-3 text-center">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-300 text-sm mb-5 text-center">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-6 justify-center">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-white/10 px-3 py-1 rounded-full text-pink-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GITHUB BUTTON */}
              <div className="flex justify-center">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 border border-pink-500 px-4 py-2 rounded-full text-sm hover:bg-pink-500 hover:text-white transition"
                >
                  <FaGithub /> GitHub
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
