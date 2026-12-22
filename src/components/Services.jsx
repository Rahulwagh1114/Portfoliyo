import { motion } from "framer-motion";
import {
  Globe, Layers, ShoppingCart, Code, Cpu, Server, TrendingUp, Wrench,
  ArrowRight,
} from "lucide-react";
import "./Services.css";

const services = [
  [Globe, "Website Development", "Build modern, responsive and user-friendly websites that establish your online presence, showcase your business and connect with potential customers."],
  [Layers, "Full Stack Web Development", "Complete Full stack applications with clean UI, reliable backend systems, secure authentication and database integration."],
  [ShoppingCart, "E-commerce Development", "Online stores with product management, shopping carts, payment gateway integration,Order ,track and business dashboards."],
  [Code, "Custom Software", "Billing, booking and management software with admin dashboards built for your workflow."],
  [Cpu, "AI Integration & Automation", "Gemini and Groq powered features, chatbots and automated WhatsApp or email messages."],
  [Server, "Backend & API Development", "Secure and scalable REST APIs, authentication, database design and third-party integrations."],
  [TrendingUp, "Startup MVP Development", "Help Businesses working first version of their idea, ready to test with real users."],
  [Wrench, "Website Maintenance & Optimization", "Improve existing websites through bug fixes, performance optimization, feature updates, security improvements and ongoing technical support."],
];

function Services() {
  return (
    <section className="services" id="services">
      <h2 className="section-title">Services I Offer</h2>
      <p className="section-subtitle">
        I help businesses, startups and individuals turn their ideas into
        reliable web products.
      </p>

      <div className="services-grid">
        {services.map(([Icon, title, text], index) => (
          <motion.article
            className="service-card"
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="service-top">
              <span className="service-icon">
                <Icon size={20} />
              </span>
              <span className="service-number">0{index + 1}</span>
            </div>

            <h3>{title}</h3>
            <p>{text}</p>

            <a href="#contact" className="service-btn">
              Discuss Project <ArrowRight size={16} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Services;