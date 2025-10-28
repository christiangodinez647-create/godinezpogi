import React, { useState } from "react";
import soloVideo from "./assets/solo.mp4";
import performanceVideo from "./assets/performance.mp4";
import natureImg from "./assets/nature.jpg";
import autobiographyImg from "./assets/autobiography.jpg";
import whispersImg from "./assets/whispers.jpg";

const Multimedia = () => {
  const [filter, setFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null); // for fullscreen modal

  // ✅ Multimedia items
  const items = [
    { id: 1, type: "video", title: "Solo Video", src: soloVideo },
    { id: 2, type: "video", title: "Performance Task #4", src: performanceVideo },
    { id: 3, type: "photo", title: "Wonders of Nature", src: natureImg },
    { id: 4, type: "photo", title: "Autobiography", src: autobiographyImg },
    { id: 5, type: "photo", title: "Whispers of the Sea", src: whispersImg },
  ];

  // ✅ Sort: videos first, then photos
  const sortedItems = [...items].sort((a, b) =>
    a.type === "video" && b.type === "photo" ? -1 : a.type === "photo" && b.type === "video" ? 1 : 0
  );

  // ✅ Apply filter
  const filteredItems =
    filter === "all"
      ? sortedItems
      : sortedItems.filter((item) => item.type === filter);

  return (
    <section
      id="multimedia"
      className="relative py-20 text-white bg-transparent overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-10 drop-shadow-[0_0_25px_#ef4444aa]">
          My Multimedia
        </h2>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {["all", "video", "photo"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full font-semibold capitalize transition-all duration-300 ${
                filter === type
                  ? "bg-red-600 text-white shadow-[0_0_25px_#ef4444aa]"
                  : "border border-red-500 text-red-400 hover:bg-red-600/20 hover:text-white"
              }`}
            >
              {type === "all"
                ? "All"
                : type === "video"
                ? "Videos"
                : "Photos"}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#111]/80 rounded-2xl overflow-hidden shadow-[0_0_30px_#ef444466] hover:shadow-[0_0_40px_#ef4444aa] transition-all duration-500 group"
            >
              <div
                className="relative w-full h-56 overflow-hidden cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                )}
                <span className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 text-xs font-semibold rounded-full shadow-lg">
                  {item.type.toUpperCase()}
                </span>
              </div>
              <div className="p-4 text-center text-lg font-medium">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Fullscreen Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 backdrop-blur-sm"
        >
          <div
            className="max-w-5xl w-full p-4"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            {selectedItem.type === "video" ? (
              <video
                src={selectedItem.src}
                controls
                autoPlay
                className="w-full max-h-[85vh] rounded-2xl mx-auto"
              />
            ) : (
              <img
                src={selectedItem.src}
                alt={selectedItem.title}
                className="w-full max-h-[85vh] object-contain rounded-2xl mx-auto"
              />
            )}
            <p className="text-center mt-4 text-xl font-semibold">
              {selectedItem.title}
            </p>
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-8 text-white text-3xl font-bold hover:text-red-500 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Multimedia;
