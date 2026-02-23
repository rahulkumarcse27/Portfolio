import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaUser,
  FaPaperPlane,
  FaRegCopy,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const email = "rahulkumar.tech27@gmail.com";

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    if (!formData.from_name || !formData.from_email || !formData.message)
      return false;
    return /\S+@\S+\.\S+/.test(formData.from_email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      setStatus("invalid");
      return;
    }

    setLoading(true);
    setStatus("");

    emailjs
      .send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_PUBLIC_KEY,
      )
      .then(() => {
        setStatus("success");
        setFormData({
          from_name: "",
          from_email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0f0c29] via-[#1a1a40] to-[#000000] text-white py-24 overflow-hidden"
    >
      <div className="absolute w-80 h-80 bg-pink-500 opacity-20 blur-3xl rounded-full top-10 right-20"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-16 w-full relative z-10">
        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Contact <span className="text-pink-500">Me</span>
        </motion.h2>

        <p className="text-center text-gray-400 mb-16">
          Let’s build something amazing together 🚀
        </p>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* LEFT INFO */}
          <div className="space-y-8 text-center md:text-left">
            <div className="inline-block bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
              🟢 Available for Internships
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <FaEnvelope className="text-pink-500" />
              <span>{email}</span>
              <FaRegCopy
                onClick={copyEmail}
                className="cursor-pointer hover:text-pink-500"
              />
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <FaMapMarkerAlt className="text-pink-500" />
              <span>India</span>
            </div>

            <p className="text-gray-400">
              I’m open to AI/ML collaborations, freelance work and internships.
            </p>
          </div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6"
          >
            {/* NAME */}
            <div className="relative">
              <FaUser className="absolute top-4 left-4 text-gray-400" />
              <input
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full pl-12 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:border-pink-500 outline-none"
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <FaEnvelope className="absolute top-4 left-4 text-gray-400" />
              <input
                type="email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full pl-12 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:border-pink-500 outline-none"
              />
            </div>

            {/* MESSAGE */}
            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:border-pink-500 outline-none"
            />

            {/* BUTTON */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-full font-medium shadow-lg shadow-pink-500/30"
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
            </motion.button>

            {/* STATUS */}
            {status === "success" && (
              <p className="text-green-400 text-center">
                Message sent successfully ✅
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-center">
                Something went wrong ❌
              </p>
            )}

            {status === "invalid" && (
              <p className="text-yellow-400 text-center">
                Please fill all fields correctly ⚠️
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
