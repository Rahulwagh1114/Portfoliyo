import { motion } from "framer-motion";
import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: " 💻 Frontend",
      skills: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS","Context Api's"," Responsive Design"],
    },
    {
      title: " ⚙️ Backend",
      skills: ["Node.js", "Express.js", "REST API", "Authentication","Middleware"],
    },
    {
      title: " 🗄️ Database",
      skills: ["MongoDB", "MySQL"," Schema Design","CRUD Operations "],
    },
    {
      title: " 🛠️ Tools",
      skills: ["Git", "GitHub", "Postman", "VS Code", ],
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
        <h3 className="section-title">Technical Skills</h3>
        <p className="section-subtitle">
         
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