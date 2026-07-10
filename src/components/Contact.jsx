import { motion } from "framer-motion";
import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <section className="contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Contact Me</h2>

        <p className="section-subtitle">
          Interested in working together or discussing a project?
          Feel free to connect with me.
        </p>
      </motion.div>

      <div className="contact-container">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3>Let's Connect</h3>

          <p>
            I’m open to full-stack development opportunities, internships,
            freelance work, and collaborative projects.
          </p>

          <div className="contact-details">
            <div>
              <span>Email</span>
              <p>rahulwagh1114@gmail.com</p>
            </div>

            <div>
              <span>Location</span>
              <p>Nagpur, Maharashtra, India</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />

          <textarea rows="6" placeholder="Your Message" required></textarea>

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;