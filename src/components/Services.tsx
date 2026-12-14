import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

const services = [
  {
    id: "brand",
    title: "Brand",
    description: "Our branding services cover every aspect of your brand's development, from logo creation to voice and style guidelines.",
    items: ["Brand Strategy", "Logo & Identity", "Guidelines", "Rebranding", "Packaging"],
    image: "https://picsum.photos/seed/brand/800/600",
  },
  {
    id: "uiux",
    title: "UI/UX",
    description: "Our UI/UX services are designed to create interfaces that are not just aesthetically pleasing but also functional and intuitive.",
    items: ["UX Design", "User Testing", "Prototyping", "Mobile UI", "Web App Design"],
    image: "https://picsum.photos/seed/uiux/800/600",
  },
  {
    id: "animation",
    title: "Animation",
    description: "Whether it's motion graphics for a marketing campaign or dynamic UI animations, we transform static ideas into engaging narratives.",
    items: ["2D Animation", "Motion Graphics", "Explainer Videos", "UI Animation", "Logo Animation"],
    image: "https://picsum.photos/seed/anim/800/600",
  },
  {
    id: "product",
    title: "Product",
    description: "From concept to creation, our product design team ensures that each project is carefully crafted to meet user needs.",
    items: ["User Research", "Wireframing", "Product Concept", "Interface Design", "Usability Testing"],
    image: "https://picsum.photos/seed/prod/800/600",
  },
];

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>("brand");

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="border-b border-border last:border-0"
          >
            <button
              onClick={() => setExpanded(expanded === service.id ? null : service.id)}
              className="w-full flex justify-between items-center py-10 text-left group"
            >
              <h3 className={cn(
                "text-5xl md:text-7xl lg:text-8xl uppercase transition-all duration-500",
                expanded === service.id ? "text-primary" : "text-muted/30 group-hover:text-muted"
              )}>
                {service.title}
              </h3>
              <motion.div
                animate={{ rotate: expanded === service.id ? 45 : 0 }}
                className="p-4 rounded-full border border-border group-hover:bg-primary group-hover:text-white transition-colors"
              >
                <ArrowUpRight size={40} className="md:w-12 md:h-12" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expanded === service.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16">
                    <div className="md:col-span-1">
                      <p className="text-xl text-primary leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="md:col-span-1">
                      <ul className="space-y-3">
                        {service.items.map((item) => (
                          <li key={item} className="text-muted font-mono uppercase tracking-widest text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-1">
                      <img
                        src={service.image}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
