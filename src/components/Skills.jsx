import { motion } from "framer-motion";
import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: " 💻 Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    },
    {
      title: " ⚙️ Backend",
      skills: ["Node.js", "Express.js", "REST API", "JWT", "Authentication"],
    },
    {
      title: " 🗄️ Database",
      skills: ["MongoDB", "MySQL", "PostgreSQL"],
    },
    {
      title: " 🛠️ Tools",
      skills: ["Git", "GitHub", "Postman", "VS Code", "Docker"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I use to build professional full-stack web applications.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            viewport={{ once: true }}
          >
            <h3> {group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;