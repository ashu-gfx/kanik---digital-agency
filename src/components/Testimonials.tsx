import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Kanik truly understood our audience and created a stunning, easy-to-navigate website.",
    author: "RetailTech Inc",
    role: "CEO",
  },
  {
    text: "Their attention to detail and understanding of our brand identity were outstanding.",
    author: "EcoSmart Solutions",
    role: "Founder",
  },
  {
    text: "I highly recommend Kanik for any company looking to stand out with high-quality digital design.",
    author: "Global Ventures",
    role: "Marketing Director",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-primary text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <Quote size={80} className="text-white/20" />
            <div className="space-y-24">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="space-y-8"
                >
                  <p className="text-3xl md:text-5xl font-medium leading-tight">
                    "{t.text}"
                  </p>
                  <div className="font-mono uppercase tracking-widest text-sm">
                    <span className="text-white">{t.author}</span>
                    <span className="text-white/40 mx-4">—</span>
                    <span className="text-white/60">{t.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-96 h-96 border border-white/10 rounded-full flex items-center justify-center"
            >
              <div className="w-64 h-64 border border-white/20 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 bg-white rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
