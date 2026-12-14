import { motion } from "motion/react";

const projects = [
  {
    id: 1,
    title: "Earth's Palette",
    category: "Art Direction",
    image: "https://picsum.photos/seed/earth/800/1000",
  },
  {
    id: 2,
    title: "Visual Vibrancy",
    category: "Branding",
    image: "https://picsum.photos/seed/vibrant/800/1200",
  },
  {
    id: 3,
    title: "Cosmic Chronicles",
    category: "Art Direction",
    image: "https://picsum.photos/seed/cosmic/800/1100",
  },
  {
    id: 4,
    title: "Wanderlust",
    category: "3D Commercial",
    image: "https://picsum.photos/seed/wander/800/1200",
  },
];

export default function Portfolio() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[3/4] bg-surface">
              <motion.img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white text-xs font-mono uppercase tracking-widest bg-primary px-3 py-1">
                  View Project
                </span>
              </div>
            </div>
            <div className="mt-6 flex justify-between items-start">
              <div>
                <h3 className="text-xl font-medium group-hover:text-muted transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted font-mono uppercase tracking-widest mt-1">
                  {project.category}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
