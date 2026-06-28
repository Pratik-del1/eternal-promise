import { motion } from "framer-motion";

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 120, -120, 0],
          y: [0, -80, 100, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[700px] h-[700px] rounded-full blur-[180px]
        bg-pink-500/25 -top-52 -left-52"
      />

      <motion.div
        animate={{
          x: [0, -150, 100, 0],
          y: [0, 120, -120, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[650px] h-[650px] rounded-full blur-[180px]
        bg-purple-600/25 bottom-0 right-0"
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] rounded-full blur-[150px]
        bg-rose-400/20 top-1/3 left-1/2 -translate-x-1/2"
      />

    </div>
  );
}

export default AnimatedBackground;