import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatWidget from "./ChatWidget";
import Education from "./components/Education";
import Services from "./components/Services";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <ChatWidget/>
        <Skills />
        <Services/>
        <Projects />
        <Education/>
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;