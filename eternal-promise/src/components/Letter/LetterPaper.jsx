import { motion } from "framer-motion";

export default function LetterPaper({ show }) {
  return (
    <motion.div
      initial={{
        y: 250,
        opacity: 0,
        scale: 0.9,
      }}
      animate={
        show
          ? {
              y: 0,
              opacity: 1,
              scale: 1,
            }
          : {}
      }
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      className="max-w-3xl mx-auto"
    >
      <div className="letter-paper glass-paper">

        <motion.h2
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="letter-title"
        >
          Dear Ishika ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="letter-paragraph"
        >
          I know I've made mistakes.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="letter-paragraph"
        >
          This website wasn't made just with code...
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.2 }}
          className="letter-paragraph"
        >
          It was made with every memory, every smile, every laugh,
          and every hope that maybe one day we could smile together again.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 3 }}
          className="letter-paragraph"
        >
          Thank you for every moment you've given me.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 3.8 }}
          className="letter-paragraph"
        >
          No matter what happens,
          you'll always have a special place in my heart.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : {}}
          transition={{ delay: 4.8 }}
          className="letter-signature"
        >
          <p>Forever Yours,</p>

          <h3>Pratik ❤️</h3>
        </motion.div>

      </div>
    </motion.div>
  );
}