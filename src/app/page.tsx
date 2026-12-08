import Header from "../components/layout/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import PracticeAreas from "../components/sections/PracticeAreas";
import Team from "../components/sections/Team";
import Blog from "../components/sections/Blog";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <div className="values-bar">
          <span>Ética</span>
          <span>Responsabilidade</span>
          <span>Compromisso</span>
        </div>

        <About />
        <PracticeAreas />
        <Team />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
