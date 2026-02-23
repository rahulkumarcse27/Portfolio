import { motion } from "framer-motion";
import { FaCode, FaBrain, FaLaptopCode, FaDatabase } from "react-icons/fa";
import { useEffect, useState } from "react";

const About = () => {
  // 🔢 Custom Counter Animation (No external library)
  const useCounter = (end, duration = 2000) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [end, duration]);

    return count;
  };

  const projects = useCounter(5);
  const dsa = useCounter(250);
  const tech = useCounter(12);

  const skills = ["DSA", "OOPS", "DBMS", "MongoDB", "OS", "System Design"];

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-white overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute w-80 h-80 bg-purple-500 opacity-20 blur-3xl rounded-full top-20 right-10"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-pink-500">Me</span>
          </h2>

          <div className="w-24 h-1 bg-pink-500 mb-8 rounded-full"></div>

          <p className="text-gray-300 mb-6 leading-relaxed">
            I'm a 3rd year Engineering student passionate about building
            <span className="text-pink-500"> AI/ML solutions</span> and scalable
            <span className="text-pink-500"> full-stack applications</span>.
            I work with React, Node.js, JavaScript, Python and modern databases
            with strong problem-solving skills in DSA.
          </p>

          <p className="text-gray-400 mb-10">
            I focus on writing clean, optimized and production-ready code
            while continuously learning new technologies.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 mb-10 text-center">
            <div>
              <h3 className="text-3xl font-bold text-pink-500">{projects}+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-pink-500">{dsa}+</h3>
              <p className="text-gray-400 text-sm">DSA Problems</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-pink-500">{tech}+</h3>
              <p className="text-gray-400 text-sm">Technologies</p>
            </div>
          </div>

          {/* SKILLS */}
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm border border-pink-500"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* QUICK INFO */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6 text-pink-500">
              Quick Info
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li><strong>Name:</strong> Rahul Yadav</li>
              <li><strong>Location:</strong> India</li>
              <li><strong>Role:</strong> AI/ML Engineer & Full Stack Developer</li>
              <li><strong>Education:</strong> B.Tech (3rd Year)</li>
              <li><strong>Focus:</strong> Scalable Apps | DSA | AI/ML</li>
            </ul>
          </div>

          {/* SPECIALIZATION CARDS */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <FaLaptopCode />, title: "Full Stack Development" },
              { icon: <FaBrain />, title: "AI / ML" },
              { icon: <FaCode />, title: "DSA & Problem Solving" },
              { icon: <FaDatabase />, title: "Database Design" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center backdrop-blur-lg"
              >
                <div className="text-pink-500 text-2xl mb-2">
                  {item.icon}
                </div>
                <p className="text-sm text-gray-300">{item.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;