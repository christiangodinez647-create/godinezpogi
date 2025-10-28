import React, { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes, FaFacebook, FaInstagram, FaPhone } from "react-icons/fa";
import Typed from "typed.js";
import Multimedia from "./Multimedia";
import ParticlesBackground from "./ParticlesBackground";
import MusicBox from "./MusicBox";
import cjImage from "./assets/cj.jpg";
import MyHobbies from "./MyHobbies";
import Contact from "./Contact";
import Navbar from "./Navbar"; 


function Hero() {
  const el = useRef(null);
  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Ang Pogiboi ng Max Center, Mactan'],
      typeSpeed: 45,
      backSpeed: 25,
      showCursor: true,
      cursorChar: '|',
      loop: false
    });
    return () => typed.destroy();
  }, []);

  return (
    <section
  id="home"
  className="grid md:grid-cols-2 gap-10 items-center py-24 px-6 sm:px-10 md:px-16 lg:px-28"
>
  {/* LEFT SIDE — Text */}
  <div className="ml-4 sm:ml-10 md:ml-16 max-w-xl text-center md:text-left">
    <div className="text-sm sm:text-base md:text-lg uppercase text-electric-blue font-semibold tracking-wide">
      Heyooo, I'm
    </div>

    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-3">
      Christian James S. Godinez
    </h1>

    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-300">
      From <span className="font-semibold text-white">BSIT-3C</span>
    </p>

    {/* ✅ Buttons — Fully Responsive + Hover/Active Effects */}
    <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4">
     <a
  href="#multimedia"
  className="w-full sm:w-auto px-8 py-3 sm:py-4 rounded-full font-semibold text-red-500 border border-red-500 bg-transparent 
  hover:bg-red-600 hover:text-white hover:shadow-[0_0_25px_rgba(255,0,0,0.7)] 
  active:scale-95 active:shadow-[0_0_35px_rgba(255,0,0,0.9)] 
  transition-all duration-300 ease-in-out text-base sm:text-lg text-center"
>
  View Multimedia
</a>


      <a
        href="#contact"
        className="w-full sm:w-auto px-8 py-3 sm:py-4 rounded-full font-semibold text-red-500 border border-red-500 bg-transparent 
        hover:bg-red-600 hover:text-white hover:shadow-[0_0_25px_rgba(255,0,0,0.7)] 
        active:scale-95 active:shadow-[0_0_35px_rgba(255,0,0,0.9)] 
        transition-all duration-300 ease-in-out text-base sm:text-lg text-center"
      >
        Contact Me
      </a>
    </div>

    <div className="mt-10 text-lg sm:text-xl md:text-2xl text-gray-200">
      <span ref={el} className="font-medium" />
    </div>
  </div>

  {/* RIGHT SIDE — Music Box */}
  <div className="relative flex justify-center items-center scale-100 sm:scale-105">
    <MusicBox />
  </div>
</section>



  );
}
function About() {
  const [activeTab, setActiveTab] = useState("skills");

  const renderContent = () => {
  const listBase =
    "group transition-all duration-300 transform hover:translate-x-2 hover:text-red-400 hover:scale-[1.03] cursor-pointer";

  if (activeTab === "skills") {
    return (
      <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300">
        {[
          "💻 Web Development (React, Tailwind, Node.js)",
          "🎨 UI/UX Design",
          "⚙️ Problem Solving",
          "📱 Responsive Design",
          "🧠 Debugging & Optimization",
        ].map((item, index) => (
          <li
            key={index}
            className={`${listBase} hover:drop-shadow-[0_0_10px_#ef4444aa]`}
          >
            {item}
          </li>
        ))}
      </ul>
    );
  } else if (activeTab === "education") {
    return (
      <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300">
        {[
          "🎓 BS in Information Technology — Lapu-Lapu City College",
          "🏫 Senior High School — Mactan National High School",
          "📘 High School — Mactan National High School",
        ].map((item, index) => (
          <li
            key={index}
            className={`${listBase} hover:drop-shadow-[0_0_10px_#ef4444aa]`}
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }
};


  return (
    <section id="about" className="relative py-20 bg-transparent text-white overflow-hidden">

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT — Profile image */}
          <div className="flex justify-center mb-8 md:mb-0">
            <div className="w-60 sm:w-72 md:w-80 h-auto rounded-2xl overflow-hidden shadow-[0_0_40px_#ef4444aa] hover:shadow-[0_0_60px_#ef4444] transition-all duration-500 cursor-pointer">
              <img
                src={cjImage}
                alt="Christian"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT — About text + Tabs */}
          <div className="animate-fadeIn text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-red-500 mb-4">
              About Me
            </h2>

            <p className="text-gray-300 leading-relaxed mb-6 text-justify sm:text-base md:text-lg transition-all duration-500 hover:text-gray-100 hover:scale-[1.02] cursor-default">
              I'm{" "}
              <span className="text-red-500 font-semibold">
                Christian James Godinez
              </span>
              , a BSIT student with a strong passion for technology,
               design, and innovation. I enjoy building modern web designs and crafting functional, 
               user-centered experiences that blend logic, creativity, and clean aesthetics.
                My goal is to create digital solutions that not only work seamlessly but also make
                 a lasting impact on users. I’m continuously learning new tools and technologies to
                  enhance my skills and stay ahead in the ever-evolving world of tech.
            </p>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
              {["skills", "education"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                    activeTab === tab
                      ? "bg-red-600 text-white shadow-[0_0_20px_#ef4444aa]"
                      : "text-red-400 hover:text-white hover:bg-red-600/20"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-[#111111]/60 rounded-xl p-5 sm:p-6 shadow-[0_0_20px_#ef444466] transition-all duration-300 text-sm sm:text-base md:text-lg">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Background Particles */}
      <ParticlesBackground />

      {/* Foreground content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Multimedia />
        <MyHobbies />
        <Contact />
      </div>
    </div>
  );
}

