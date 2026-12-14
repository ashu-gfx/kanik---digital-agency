import { motion } from "motion/react";

const posts = [
  {
    title: "The Art of Crafting a Brand Identity That Stands Out",
    date: "September 26, 2024",
    category: "Creative",
    excerpt: "Take readers through your agency's process of building a website, from initial consultation to final launch.",
    image: "https://picsum.photos/seed/brand1/800/500",
  },
  {
    title: "From Concept to Creation: Inside Our Design Process",
    date: "September 26, 2024",
    category: "Creative",
    excerpt: "Focus on how tailored designs can reflect a brand's identity, improve user experience, and increase conversions.",
    image: "https://picsum.photos/seed/process1/800/500",
  },
  {
    title: "10 Website Design Trends Every Business Should Know in 2025",
    date: "September 26, 2024",
    category: "Creative",
    excerpt: "Highlight the benefits of custom website design over generic templates.",
    image: "https://picsum.photos/seed/trend1/800/500",
  },
];

export default function Blog() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
        <div>
          <span className="text-muted font-mono uppercase tracking-widest text-xs block mb-4">[blog]</span>
          <h2 className="text-4xl font-medium">Our expert insights.</h2>
        </div>
        <a href="#" className="px-6 py-2 border border-border rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all">
          Read all news
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[16/10] mb-8">
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-xs font-mono uppercase tracking-widest text-muted">
                <span>{post.date}</span>
                <span>/</span>
                <span className="text-primary">{post.category}</span>
              </div>
              <h3 className="text-2xl font-medium leading-tight group-hover:text-muted transition-colors">
                {post.title}
              </h3>
              <p className="text-muted line-clamp-2">
                {post.excerpt}
              </p>
              <div className="pt-4">
                <span className="inline-block px-6 py-2 border border-border rounded-full text-xs font-semibold group-hover:bg-primary group-hover:text-white transition-all">
                  Read More
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
