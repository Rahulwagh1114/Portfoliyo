import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Menu, X, Download } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          FULL STACK DEVELOPER
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Hi, I'm <span>Rahul Wagh</span>
        </motion.h1>

        <motion.h2
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
       I'm a Software Engineer and Freelancer passionate about transforming ideas into powerful digital solutions. <br/><br/> I specialize in the MERN Stack, JavaScript, TypeScript, React, and modern web technologies, And building real-world full-stack applications with fast, secure, and scalable applications. with clean UI, secure authentication, and well-structured REST APIs. <br/><br/> I focus on creating responsive, user-friendly experiences and helping startups, entrepreneurs, and businesses turn their visions into impactful web applications.
        </motion.h2>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <a href="#projects" className="btn btn-primary">
            View Projects
            <ArrowRight size={18} />
          </a>
            <a href="/Rahul-Recent_compressed.pdf" download className="resume-btn">
          <Download size={18} />
          Resume
        </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-image-card">
          <img
            src="/profile.png"
            alt="Rahul Wagh"
            className="hero-image"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;