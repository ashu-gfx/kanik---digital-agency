import { motion } from "motion/react";

export default function About() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted font-mono uppercase tracking-widest text-sm block mb-8"
          >
            [How we are]
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-medium leading-tight"
          >
            Our digital agency is a creative and{" "}
            <span className="text-muted italic">technology-driven</span> firm
            that specializes in providing a wide range of{" "}
            <span className="text-muted italic">digital services</span> to
            clients.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <a
              href="#"
              className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-full text-sm font-semibold hover:bg-white hover:text-primary border border-primary transition-all duration-300"
            >
              Get Theme
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Images */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 0.1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-10 left-0 w-1/4 hidden lg:block"
      >
        <img
          src="https://picsum.photos/seed/agency1/600/400"
          alt=""
          referrerPolicy="no-referrer"
          className="rounded-lg shadow-2xl"
        />
      </motion.div>
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 0.1 }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-10 right-0 w-1/4 hidden lg:block"
      >
        <img
          src="https://picsum.photos/seed/agency2/600/400"
          alt=""
          referrerPolicy="no-referrer"
          className="rounded-lg shadow-2xl"
        />
      </motion.div>
    </section>
  );
}
