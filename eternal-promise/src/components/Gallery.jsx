import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import galleryData from "../data/galleryData";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openImage = (index) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % galleryData.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === 0 ? galleryData.length - 1 : prev - 1
    );
  };

  return (
    <section id="gallery" className="py-28">
      <div className="container">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-title"
        >
          Our Memories ❤️
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {galleryData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
              }}
              whileHover={{
                y: -8,
              }}
              className="glass rounded-3xl overflow-hidden cursor-pointer group"
              onClick={() => openImage(index)}
            >
              <div className="overflow-hidden aspect-[3/4]">

                <motion.img
                  whileHover={{
                    scale: 1.08,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="p-5">

                <h3
                  className="text-2xl mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {item.title}
                </h3>

                <p className="text-pink-200 text-sm">
                  {item.date}
                </p>

              </div>
            </motion.div>
          ))}

        </div>
      </div>

      <AnimatePresence>

        {selectedIndex !== null && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-lg flex items-center justify-center p-6"
            onClick={closeImage}
          >

            {/* Previous */}

            <button
              onClick={prevImage}
              className="absolute left-6 text-white text-3xl hover:text-pink-400 transition"
            >
              <FaChevronLeft />
            </button>

            {/* Image */}

            <motion.img
              key={selectedIndex}
              initial={{
                scale: 0.9,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              src={galleryData[selectedIndex].image}
              alt={galleryData[selectedIndex].title}
              onClick={(e) => e.stopPropagation()}
              className="
                max-w-[90vw]
                max-h-[80vh]
                w-auto
                h-auto
                object-contain
                rounded-3xl
                shadow-2xl
              "
            />

            {/* Next */}

            <button
              onClick={nextImage}
              className="absolute right-6 text-white text-3xl hover:text-pink-400 transition"
            >
              <FaChevronRight />
            </button>

            {/* Close */}

            <button
              onClick={closeImage}
              className="absolute top-8 right-8 text-white text-3xl hover:text-pink-400 transition"
            >
              <FaTimes />
            </button>

            {/* Caption */}

            <div
              className="
                absolute
                bottom-8
                left-1/2
                -translate-x-1/2
                text-center
              "
            >

              <h2
                className="text-4xl"
                style={{
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {galleryData[selectedIndex].title}
              </h2>

              <p className="mt-2 text-pink-200">
                {galleryData[selectedIndex].date}
              </p>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}