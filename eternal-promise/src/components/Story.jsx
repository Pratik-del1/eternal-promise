import { motion } from "framer-motion";
import { Element } from "react-scroll";
import storyData from "../data/storyData";

export default function Story() {
  return (
    <Element name="story">
      <section className="relative">

        <div className="container">

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Our Story
          </motion.h2>

          <div className="relative max-w-3xl mx-auto">

            {/* Timeline */}

            <div className="absolute left-8 top-8 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-pink-500 via-rose-400 to-transparent"></div>

            {storyData.map((item, index) => (

              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  x: -60,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: .7,
                  delay: index * .12,
                }}
                viewport={{ once: true }}
                className="relative flex items-start gap-8 mb-16"
              >

                {/* Timeline Circle */}

                <motion.div
                  whileHover={{
                    scale: 1.15,
                  }}
                  className="relative z-10 flex-shrink-0"
                >

                  <div
                    className="
                    w-16
                    h-16
                    rounded-full
                    bg-gradient-to-br
                    from-pink-500
                    to-rose-400
                    flex
                    items-center
                    justify-center
                    text-3xl
                    shadow-[0_0_35px_rgba(255,105,180,.35)]
                  "
                  >
                    {item.icon}
                  </div>

                </motion.div>

                {/* Card */}

                <motion.div
                  whileHover={{
                    y: -6,
                    scale: 1.015,
                  }}
                  transition={{
                    duration: .25,
                  }}
                  className="glass flex-1 rounded-[28px] p-9"
                >

                  <h3
                    className="text-3xl mb-5"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-gray-300 leading-8 text-[17px]">
                    {item.description}
                  </p>

                </motion.div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
    </Element>
  );
}