import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      icon: FaGithub,
      link: "https://github.com/rahulkumarcse27",
    },
    {
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/rahulkumarcse27/",
    },
    {
      icon: FaInstagram,
      link: "https://instagram.com/er_rahul_12/",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-gray-300 py-16 overflow-hidden">
      {/* Glow */}
      <div className="absolute w-72 h-72 bg-pink-500 opacity-20 blur-3xl rounded-full bottom-10 left-20"></div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 text-center relative z-10">
        {/* NAME */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-4"
        >
          Rahul{" "}
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Kumar
          </span>
        </motion.h2>

        {/* TAGLINE */}
        <p className="mb-8 text-gray-400 max-w-xl mx-auto">
          AI/ML Engineer & Full Stack Developer focused on building intelligent,
          scalable and real-world impactful applications.
        </p>

        {/* DIVIDER */}
        <div className="w-24 h-1 bg-pink-500 mx-auto mb-10 rounded-full"></div>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-6 text-xl mb-12">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 8 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/10 hover:border-pink-500 hover:text-pink-500 transition"
              >
                <Icon />
              </motion.a>
            );
          })}
        </div>

        {/* BACK TO TOP */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.2 }}
          className="inline-flex items-center justify-center mb-10 bg-pink-600 hover:bg-pink-700 transition w-12 h-12 rounded-full text-white shadow-lg shadow-pink-500/30"
        >
          <FaArrowUp />
        </motion.a>

        {/* BUILT WITH */}
        <p className="text-sm text-gray-500 mb-2">
          Built with ❤️ using React & Tailwind CSS
        </p>

        {/* COPYRIGHT */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Rahul Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
