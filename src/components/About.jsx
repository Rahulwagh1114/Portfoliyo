import { motion } from "framer-motion";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-top"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">About Me</h2>

        <p className="section-subtitle">
          As a Full Stack Developer, I transform ideas into modern web applications that are fast, secure, and scalable. With hands-on experience in React, Node.js, Express.js, and MongoDB, I build responsive user interfaces, robust backend systems, and RESTful APIs while following clean coding practices and industry standards. I enjoy tackling real-world challenges through technology and continuously learning to deliver better software solutions.
        </p>
      </motion.div>
 
     <h2 style={{marginBottom:"12px",textAlign:"center"}}> Expertise & Achievements</h2> 

      <div className="about-cards">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <h3 style={{textAlign:"center"}}> 🚀 3+ </h3>

          <p style={{textAlign:"center"}}>
            Real-World Projects
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 style={{textAlign:"center"}}> 💻 10+   </h3>

          <p style={{textAlign:"center"}}>
            Technologies  
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3 style={{textAlign:"center"}}> 🧠 100+</h3>

          <p style={{textAlign:"center"}}>
             DSA Problems
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3 style={{textAlign:"center"}}> 📱 100%</h3>

          <p style={{textAlign:"center"}}>
             Responsive Design
          </p>
        </motion.div>
      </div>

       <div className="about-cards">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <h3>💻 Frontend Development</h3>

          <p>
            Building modern, responsive, and user-friendly interfaces with a strong focus on performance, accessibility, and seamless user experience.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>⚙️ Backend Development</h3>

          <p>
           Developing secure, scalable, and efficient server-side applications with clean architecture, authentication, and RESTful API design.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3>🗄️ Database & APIs</h3>

          <p>
            Designing optimized databases and integrating reliable APIs to ensure efficient data management and smooth application performance.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3>🛠️ Development Tools</h3>

          <p>
            Using industry-standard development tools for version control, testing, deployment, debugging, and collaborative software development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;