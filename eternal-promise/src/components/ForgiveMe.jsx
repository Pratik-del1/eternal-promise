import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function ForgiveMe() {
  const [yes, setYes] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const moveButton = () => {
    setPosition({
      x: Math.random() * 260 - 130,
      y: Math.random() * 140 - 70,
    });
  };

  return (
    <section
      id="forgive"
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      {yes && <Confetti recycle={false} numberOfPieces={500} gravity={0.18} />}

      <div className="max-w-4xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-6xl md:text-7xl mb-8"
          style={{
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Will You Forgive Me? ❤️
        </motion.h2>

        {!yes && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
            className="text-gray-300 text-xl leading-10 max-w-2xl mx-auto"
          >
            Every memory on this website,
            every picture and every word
            was created with only one wish...
            <br /><br />
            That someday we would smile together again.
          </motion.p>
        )}

        {!yes ? (

          <div className="mt-16 flex flex-wrap justify-center gap-8">

            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 40px rgba(255,105,180,.45)",
              }}
              whileTap={{ scale: .96 }}
              onClick={() => setYes(true)}
              className="glow-btn px-12 py-4 rounded-full text-lg"
            >
              Yes ❤️
            </motion.button>

            <motion.button
              animate={{
                x: position.x,
                y: position.y,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
              }}
              onMouseEnter={moveButton}
              className="
                px-12
                py-4
                rounded-full
                border
                border-white/20
                bg-white/5
                backdrop-blur-md
                hover:border-pink-400
                transition
              "
            >
              No 🙈
            </motion.button>

          </div>

        ) : (

          <motion.div
            initial={{
              opacity: 0,
              scale: .85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: .6,
            }}
            className="glass rounded-[32px] p-14 mt-14 max-w-3xl mx-auto"
          >

            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="text-7xl mb-8"
            >
              ❤️
            </motion.div>

            <h3
              className="text-5xl mb-8"
              style={{
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Thank You
            </h3>

            <p className="text-lg leading-10 text-gray-200 max-w-xl mx-auto">
              Thank you for believing in us one more time.
              <br /><br />
              I promise to keep choosing you,
              respecting you,
              understanding you,
              and creating countless more beautiful memories together.
            </p>

            <div className="mt-12">

              <p className="text-gray-400 italic">
                Forever Yours,
              </p>

              <h4
                className="text-3xl mt-2 text-pink-300"
                style={{
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Pratik ❤️
              </h4>

            </div>

          </motion.div>

        )}

      </div>
    </section>
  );
}