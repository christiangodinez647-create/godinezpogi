import React from "react";
import basketballImg from "./assets/manny.jpg";
import techImg from "./assets/ml.jpg";
import readingImg from "./assets/hobbies1.webp";
import ParticlesBackground from "./ParticlesBackground";

const MyHobbies = () => {
  const hobbies = [
    { 
      title: "Basketball", 
      img: basketballImg,
      desc: "I love playing basketball — it keeps me active, competitive, and helps build teamwork and focus."
    },
    { 
      title: "Playing MOBA", 
      img: techImg,
      desc: "I enjoy playing mobile games — they help me relax, sharpen my strategic thinking, and connect with friends through fun and competition."
    },
    { 
      title: "Mahjong", 
      img: readingImg,
      desc: "I love playing mahjong — it’s a great way to unwind, challenge my mind, and enjoy quality time with family and friends."
    },
  ];

  return (
    <section id="hobbies" className="relative min-h-screen text-white flex flex-col items-center justify-center overflow-hidden">
      {/* Background Particles */}
      <ParticlesBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 py-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12">
          My Hobbies
          <div className="h-[3px] w-24 bg-red-500 mx-auto mt-3 rounded-full"></div>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {hobbies.map((hobby, index) => (
            <div
              key={index}
              className="relative bg-[#1a1a1a]/70 backdrop-blur-md rounded-3xl overflow-hidden 
              shadow-lg shadow-red-900/50 hover:shadow-red-500/80 transition-all duration-500 
              group w-80 border border-red-800/30 hover:border-red-500/60 transform hover:scale-[1.05]"
            >
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src={hobby.img}
                  alt={hobby.title}
                  className="w-full h-96 object-cover rounded-3xl transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 
                group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-semibold text-red-400 mb-2">{hobby.title}</h3>
                  <p className="text-gray-300 text-sm">{hobby.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyHobbies;
