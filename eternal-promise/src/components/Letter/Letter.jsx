import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Envelope from "./Envelope";
import LetterPaper from "./LetterPaper";

export default function Letter() {
  const [opened, setOpened] = useState(false);

  return (
    <section
      id="letter"
      className="min-h-screen flex items-center justify-center py-24 px-6"
    >
      <div className="container flex justify-center">

        <AnimatePresence mode="wait">

          {!opened ? (

            <motion.div
              key="envelope"
              exit={{
                opacity: 0,
                scale: 0.85,
                y: -80,
                transition: {
                  duration: 0.6,
                },
              }}
            >
              <Envelope onOpen={() => setOpened(true)} />
            </motion.div>

          ) : (

            <motion.div
              key="paper"
              initial={{
                opacity: 0,
                y: 80,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="w-full"
            >
              <LetterPaper show={true} />
            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </section>
  );
}