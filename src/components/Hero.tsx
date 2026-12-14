import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold text-primary/20 uppercase leading-none">
            A digital Design
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold text-primary uppercase leading-none -mt-4 md:-mt-8">
            Creative Studio
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-12 flex justify-center"
        >
          <div className="flex items-center space-x-2 text-muted font-mono uppercase tracking-widest text-xs">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span>51.5072° N, 0.1276° W</span>
          </div>
        </motion.div>
      </div>

      {/* Scrolling Text */}
      <div className="mt-20 border-y border-border py-8 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="text-7xl md:text-9xl font-bold uppercase text-border mx-8"
            >
              Designing Experiences
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
