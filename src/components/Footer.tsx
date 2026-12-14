import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-24 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 pb-24">
          <div className="md:col-span-2 space-y-8">
            <span className="text-muted font-mono uppercase tracking-widest text-xs block">[get in touch]</span>
            <h2 className="text-4xl md:text-5xl font-medium leading-tight">
              We work with global brands from startups to industry leaders. <u className="cursor-pointer">Let's talk</u>
            </h2>
          </div>

          <div className="space-y-8">
            <span className="text-muted font-mono uppercase tracking-widest text-xs block">Menu</span>
            <ul className="space-y-4 font-medium text-xl">
              <li><a href="#" className="hover:text-muted transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Pages</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div className="space-y-8">
            <span className="text-muted font-mono uppercase tracking-widest text-xs block">Social</span>
            <ul className="space-y-4 font-medium text-xl">
              <li><a href="#" className="hover:text-muted transition-colors">Behance</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Dribbble</a></li>
              <li><a href="#" className="hover:text-muted transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-12 border-t border-border gap-8">
          <div className="flex items-center space-x-4 text-muted font-mono uppercase tracking-widest text-xs">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span>Cape Town • 13:21</span>
          </div>
          <div className="text-2xl font-bold tracking-tighter">
            ©2026
          </div>
          <div className="text-2xl font-bold tracking-tighter hover:text-muted transition-colors cursor-pointer">
            hello@neuronthemes.com
          </div>
        </div>
      </div>
    </footer>
  );
}
