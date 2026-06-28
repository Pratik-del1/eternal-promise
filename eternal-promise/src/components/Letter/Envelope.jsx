import { motion } from "framer-motion";

export default function Envelope({ onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex justify-center"
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.04,
          rotate: -2,
        }}
        whileTap={{
          scale: 0.98,
        }}
        onClick={onOpen}
        className="relative cursor-pointer"
      >
        {/* Glow */}

        <div className="absolute inset-0 rounded-[30px] bg-pink-500/20 blur-3xl scale-110"></div>

        {/* Envelope */}

        <div className="relative w-[340px] h-[230px] rounded-[28px] overflow-hidden bg-gradient-to-br from-pink-100 to-white shadow-[0_20px_60px_rgba(0,0,0,.35)]">

          {/* Back */}

          <div className="absolute inset-0 bg-gradient-to-br from-white via-pink-50 to-pink-100"></div>

          {/* Left Fold */}

          <div
            className="absolute left-0 bottom-0 w-1/2 h-full"
            style={{
              clipPath: "polygon(0 0,100% 50%,0 100%)",
              background: "#f9dbe6",
            }}
          />

          {/* Right Fold */}

          <div
            className="absolute right-0 bottom-0 w-1/2 h-full"
            style={{
              clipPath: "polygon(100% 0,0 50%,100% 100%)",
              background: "#f7cfdc",
            }}
          />

          {/* Bottom Fold */}

          <div
            className="absolute bottom-0 left-0 w-full h-1/2"
            style={{
              clipPath: "polygon(0 0,50% 100%,100% 0)",
              background: "#ffe8ef",
            }}
          />

          {/* Top Flap */}

          <motion.div
            whileHover={{
              rotateX: 12,
            }}
            style={{
              transformOrigin: "top",
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-pink-200 to-pink-100"
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0,100% 0,50% 100%)",
              }}
            />
          </motion.div>

          {/* Wax Seal */}

          <motion.div
            animate={{
                scale:[1,1.1,1],
                boxShadow:[
                "0 0 0 rgba(255,105,180,.2)",
                "0 0 35px rgba(255,105,180,.5)",
                "0 0 0 rgba(255,105,180,.2)"
                ]
                }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg flex items-center justify-center text-white text-2xl"
          >
            ❤️
          </motion.div>
        </div>

        {/* Text */}

        <div className="text-center mt-10">

          <h2
            className="text-5xl mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
            }}
          >
            A Letter For You
          </h2>

          <p className="text-pink-200 tracking-widest uppercase text-sm">
            Click the Envelope
          </p>

        </div>
      </motion.div>
    </motion.div>
  );
}