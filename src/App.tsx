import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Stats />
        <Services />
        <Testimonials />
        <Clients />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
