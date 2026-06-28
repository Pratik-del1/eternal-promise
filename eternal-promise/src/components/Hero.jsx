import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { scroller } from "react-scroll";
import { FaChevronDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="container text-center">

        <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-black mb-8 text-center"
            style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(4rem,8vw,7rem)",
                lineHeight: 1.05,
                color: "#FFE6F2",
                textShadow: `
                0 0 10px rgba(255,120,180,.35),
                0 0 35px rgba(255,80,170,.25)
                `,
            }}
            >
            Dear Ishika ❤️
        </motion.h1>

        <TypeAnimation
          sequence={[
            "Every heartbeat carries a memory of you.",
            1800,
            "Every moment reminds me how much you mean to me.",
            1800,
            "This little website is made with love, only for you ❤️",
            2200,
          ]}
          wrapper="p"
          speed={60}
          repeat={Infinity}
          className="mx-auto text-lg md:text-2xl text-gray-300 max-w-3xl"
        />

        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={() =>
            scroller.scrollTo("story", {
              smooth: true,
              duration: 1200,
              offset: -30,
            })
          }
          className="glow-btn mt-14"
        >
          Begin Our Story
        </motion.button>

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.6,
          }}
          className="mt-20 flex flex-col items-center"
        >
          <span className="uppercase tracking-[8px] text-xs text-gray-400 mb-3">
            Scroll
          </span>

          <FaChevronDown
            className="text-pink-400 text-xl"
          />
        </motion.div>

      </div>
    </section>
  );
}