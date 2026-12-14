import { motion } from "motion/react";

const clients = [
  "Kotona", "Archzilla", "Kaon", "Otivar",
  "Conlectio", "Torfa", "Square", "Fusion"
];

export default function Clients() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
        <div>
          <span className="text-muted font-mono uppercase tracking-widest text-xs block mb-4">[our clients]</span>
          <h2 className="text-4xl font-medium">Our Clients</h2>
        </div>
        <div className="text-muted text-4xl font-light">[+]</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
        {clients.map((client, i) => (
          <motion.div
            key={client}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white h-48 flex flex-col justify-center items-center group cursor-pointer"
          >
            <span className="text-muted font-mono uppercase tracking-widest text-[10px] mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
              0{i + 1}. {client}
            </span>
            <div className="text-2xl font-bold tracking-tighter grayscale group-hover:grayscale-0 transition-all">
              {client.toUpperCase()}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
