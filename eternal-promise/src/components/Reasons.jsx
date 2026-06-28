import { motion } from "framer-motion";
import reasons from "../data/reasonsData";

export default function Reasons() {
  return (
    <section id="reasons">
      <div className="container">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-title"
        >
          Reasons Why I Love You ❤️
        </motion.h2>

        <div className="max-w-5xl mx-auto space-y-8">

          {reasons.map((reason, index) => (

            <motion.div
              key={reason.id}
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -5,
                scale: 1.01,
              }}
              className="glass rounded-3xl p-8 md:p-10 flex items-start gap-6"
            >

              {/* Emoji */}

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  to-rose-400
                  flex
                  items-center
                  justify-center
                  text-3xl
                  flex-shrink-0
                  shadow-lg
                  shadow-pink-500/20
                "
              >
                {reason.emoji}
              </div>

              {/* Content */}

              <div className="flex-1">

                <h3
                  className="text-3xl mb-3"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {reason.title}
                </h3>

                <p className="text-gray-300 leading-8 text-lg">
                  {reason.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}