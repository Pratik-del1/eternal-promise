import { FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-28 px-6 overflow-hidden">

      {/* Glowing Divider */}

      <div className="w-full flex justify-center mb-20">
        <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          <FaHeart className="mx-auto text-pink-400 text-5xl mb-10 drop-shadow-[0_0_18px_rgba(255,105,180,.5)]" />
        </motion.div>

        <h2
          className="text-5xl md:text-6xl leading-tight mb-10"
          style={{
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Every Story Deserves
          <br />
          A Beautiful Ending
        </h2>

        <p className="text-lg text-gray-300 leading-10">

          Thank you for taking the time
          to read every word,
          smile at every memory,
          and understand my heart.

          <br /><br />

          No matter where life takes us,
          you'll always be one of
          the most beautiful chapters
          I've ever lived.

        </p>

        <div className="w-28 h-[2px] bg-pink-400/40 mx-auto my-14 rounded-full"></div>

        <p className="text-gray-400 italic">
          Forever Yours,
        </p>

        <h3
          className="text-3xl mt-3 text-pink-300"
          style={{
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Pratik ❤️
        </h3>

      </motion.div>

    </footer>
  );
}