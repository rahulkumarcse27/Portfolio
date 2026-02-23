import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiTensorflow,
  SiTailwindcss,
} from "react-icons/si";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "Python", icon: <FaPython /> },
        { name: "Java", icon: <FaCode /> },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: <FaReact /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express.js", icon: <FaNodeJs /> },
        { name: "REST APIs", icon: <FaCode /> },
      ],
    },
    {
      title: "AI / ML",
      skills: [
        { name: "TensorFlow", icon: <SiTensorflow /> },
        { name: "Machine Learning", icon: <FaPython /> },
        { name: "Data Analysis", icon: <FaPython /> },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "SQL", icon: <FaDatabase /> },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
        { name: "VS Code", icon: <FaCode /> },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-white overflow-hidden py-20"
    >
      {/* Glow */}
      <div className="absolute w-80 h-80 bg-pink-500 opacity-20 blur-3xl rounded-full bottom-10 left-20"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 w-full text-center relative z-10">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-20"
        >
          My <span className="text-pink-500">Skills</span>
        </motion.h2>

        {/* Categories */}
        <div className="space-y-20">
          {skillCategories.map((category, i) => (
            <div key={i} className="flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-pink-400 mb-10">
                {category.title}
              </h3>

              <div className="flex flex-wrap justify-center gap-8 max-w-5xl">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.08 }}
                    className="w-[140px] sm:w-[160px] bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl hover:border-pink-500 transition duration-300 flex flex-col items-center gap-3"
                  >
                    <div className="text-3xl text-pink-500">{skill.icon}</div>

                    <p className="text-sm font-semibold text-center">
                      {skill.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
