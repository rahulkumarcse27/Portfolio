import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaArrowDown,
} from "react-icons/fa";
import profile from "../assets/portimg.jpeg";

const resume = new URL("../assets/RahulResume27.pdf", import.meta.url).href;

const Hero = () => {
  const [text] = useTypewriter({
    words: [
      "AI/ML Engineer",
      "Full Stack Developer",
      "React Specialist",
      "Problem Solver",
    ],
    loop: true,
    typeSpeed: 70,
    deleteSpeed: 40,
    delaySpeed: 1500,
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning ☀️");
    else if (hour < 18) setGreeting("Good Afternoon 🌤️");
    else setGreeting("Good Evening 🌙");

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / 50,
        y: e.clientY / 50,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const techStack = [
    "React",
    "Node.js",
    "JavaScript",
    "Python",
    "MongoDB",
    "TensorFlow",
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-white"
    >
      {/* Background Glow */}
      <div
        className="absolute w-96 h-96 bg-pink-500 opacity-20 blur-3xl rounded-full"
        style={{ top: 100 + mousePosition.y, left: 100 + mousePosition.x }}
      />
      <div
        className="absolute w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full"
        style={{
          bottom: 100 - mousePosition.y,
          right: 100 - mousePosition.x,
        }}
      />

      {/* Grid overlay for depth */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <p className="text-gray-400 mb-2">{greeting}</p>

          {/* Availability badge */}
          <div className="flex justify-center md:justify-start mb-4">
            <span className="relative flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
              Open to Internships
            </span>
          </div>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Rahul Kumar
            </span>
          </h1>

          {/* Typewriter */}
          <h2 className="text-3xl md:text-5xl font-bold text-pink-500 mb-6 min-h-[60px]">
            {text}
            <Cursor cursorColor="#ec4899" />
          </h2>

          {/* Description */}
          <p className="text-gray-300 mb-8 max-w-xl mx-auto md:mx-0">
            I build intelligent AI/ML solutions and scalable full-stack
            applications focused on real-world impact, performance, and clean
            architecture.
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
            {techStack.map((tech, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.08 }}
                className="bg-white/10 px-3 py-1 rounded-full text-sm flex items-center gap-1"
              >
                <FaCode className="text-pink-400" /> {tech}
              </motion.span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="bg-pink-600 px-6 py-3 rounded-full font-medium hover:bg-pink-700 transition shadow-lg shadow-pink-500/30"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={resume}
              download
              className="border border-pink-500 px-6 py-3 rounded-full hover:bg-pink-500 hover:text-white transition"
            >
              Download Resume
            </motion.a>
          </div>

          {/* Social icons */}
          <div className="flex justify-center md:justify-start gap-5 text-xl">
            <a href="https://github.com/rahulkumarcse27/" target="_blank">
              <div className="p-3 bg-white/5 rounded-full hover:text-pink-500 transition">
                <FaGithub />
              </div>
            </a>

            <a href="https://linkedin.com/rahulkumarcse27" target="_blank">
              <div className="p-3 bg-white/5 rounded-full hover:text-pink-500 transition">
                <FaLinkedin />
              </div>
            </a>

            <a href="mailto:rahulkumar.tech27@gmail.com">
              <div className="p-3 bg-white/5 rounded-full hover:text-pink-500 transition">
                <FaEnvelope />
              </div>
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="p-2 rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 shadow-2xl"
          >
            <img
              src={profile}
              alt="Rahul Yadav"
              className="w-72 md:w-96 rounded-3xl object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-pink-500 text-xl animate-bounce"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
};

export default Hero;
