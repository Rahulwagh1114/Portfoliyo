import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
          A Full Stack Developer specializing in the MERN stack. I build scalable, responsive, and user-focused web applications with clean architecture and modern technologies.
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
        >
          Turning ideas into fast, secure, and scalable web applications.Passionate about building real-world full-stack applications with
          clean UI, secure authentication, REST APIs, and responsive user
          experiences.
        </motion.p>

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

          <a
            href="https://github.com/Rahulwagh1114"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/Rahulwagh1114"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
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