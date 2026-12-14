import { motion } from "motion/react";

const stats = [
  { label: "Projects", value: "370", suffix: "+" },
  { label: "Employees", value: "30", suffix: "+" },
  { label: "Clients", value: "150", suffix: "+" },
  { label: "Followers", value: "250", suffix: "k" },
];

export default function Stats() {
  return (
    <section className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-left border-t border-border pt-6"
            >
              <p className="text-sm text-muted font-mono uppercase tracking-widest mb-4">
                {stat.label}
              </p>
              <div className="text-5xl md:text-7xl font-bold tracking-tighter">
                {stat.value}
                <span className="text-muted font-light">{stat.suffix}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
