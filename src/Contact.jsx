import React, { useState } from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Github } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (!name || !email || !subject || !message) {
      setError("⚠️ Please fill out all fields before sending your message.");
      return;
    }
    alert("✅ Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">
      {/* Background Particles */}
      <ParticlesBackground />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 py-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12">
          Get In Touch
          <div className="h-[3px] w-24 bg-red-500 mx-auto mt-3 rounded-full"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#1a1a1a]/70 backdrop-blur-md p-10 rounded-3xl border border-red-800/30 shadow-lg shadow-red-900/50">
          
          {/* Left - Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-red-400">Let's Connect</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm always open to collaborating on new projects, sharing ideas, or helping out with creative opportunities. 
              Feel free to reach out and let's build something awesome together!
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4 bg-[#111]/60 p-4 rounded-xl border border-red-900/40 hover:border-red-500/70 transition">
                <Mail className="text-red-500 w-6 h-6" />
                <div>
                  <p className="font-medium">Email</p>
                  <a href="mailto:godinez.christianjames@llcc.edu.ph" className="text-gray-400 hover:text-red-400 transition">
                    godinez.christianjames@llcc.edu.ph 
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#111]/60 p-4 rounded-xl border border-red-900/40 hover:border-red-500/70 transition">
                <Phone className="text-red-500 w-6 h-6" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-400">+63 998 476 6113</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#111]/60 p-4 rounded-xl border border-red-900/40 hover:border-red-500/70 transition">
                <MapPin className="text-red-500 w-6 h-6" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-gray-400">Max Center, Mactan, Lapu-Lapu City, Cebu</p>
                </div>
              </div>
            </div>

            <div className="flex gap-5 mt-6">
              <a href="https://www.facebook.com/heyocj" className="text-red-400 hover:text-red-500 transition"><Facebook size={28} /></a>
              <a href="https://www.instagram.com/cj_fromgrovest/?igsh=MTh5c2RsYWw4eTFyNg%3D%3D#" className="text-red-400 hover:text-red-500 transition"><Instagram size={28} /></a>
              <a href="https://www.linkedin.com/in/christian-godinez-b74796390/" className="text-red-400 hover:text-red-500 transition"><Linkedin size={28} /></a>
              <a href="https://github.com/christiangodinez647-create" className="text-red-400 hover:text-red-500 transition"><Github size={28} /></a>
            </div>
          </div>

          {/* Right - Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-5 bg-[#111]/60 p-8 rounded-2xl border border-red-900/40 shadow-inner">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>

            {error && (
              <p className="text-red-400 text-sm font-medium text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition duration-300 shadow-lg shadow-red-900/50"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
