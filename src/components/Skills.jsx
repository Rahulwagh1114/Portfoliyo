import { motion } from "framer-motion";
import {
  FaJava, FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaServer, FaKey,
  FaLayerGroup, FaMobileScreen, FaDiagramProject, FaDatabase, FaSitemap,
  FaCubes, FaBug, FaBolt, FaEnvelopeCircleCheck, FaWhatsapp, FaGitAlt,
  FaGithub, FaDocker, FaArrowsRotate, FaRobot,
} from "react-icons/fa6";
import {
  SiJavascript, SiTypescript, SiMongodb, SiMysql, SiMongoose, SiNextdotjs,
  SiTailwindcss, SiExpress, SiGooglegemini, SiPostman, SiGithubactions,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import "./Skills.css";

// [naam, icon, color]  (color na do to theme color lagega)
  const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      ["JavaScript", SiJavascript, "#f7df1e"],
      ["TypeScript", SiTypescript, "#3178c6"],
      ["Java", FaJava, "#f89820"],
    ],
  },
  {
    title: "Databases",
    skills: [
      ["MongoDB", SiMongodb, "#47a248"],
      ["MySQL", SiMysql, "#00a3d9"],
      ["Mongoose", SiMongoose, "#e25555"],
      ["Schema Design", FaSitemap, "#a78bfa"],
      ["CRUD Operations", FaDatabase, "#38bdf8"],
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      ["React.js", FaReact, "#61dafb"],
      ["Next.js", SiNextdotjs, "#ffffff"],
      ["Tailwind CSS", SiTailwindcss, "#38bdf8"],
      ["HTML5", FaHtml5, "#e34f26"],
      ["CSS3", FaCss3Alt, "#2196f3"],
      ["Context API", FaLayerGroup, "#a78bfa"],
      ["Responsive Design", FaMobileScreen, "#2dd4bf"],
      ["UI Component Architecture", FaCubes, "#818cf8"],
    ],
  },
  {
    title: "Backend Development",
    skills: [
      ["Node.js", FaNodeJs, "#5fa04e"],
      ["Express.js", SiExpress, "#ffffff"],
      ["REST API", FaServer, "#38bdf8"],
      ["Authentication", FaKey, "#facc15"],
      ["Middleware", FaDiagramProject, "#a78bfa"],
      ["Error Handling", FaBug, "#f87171"],
      ["Multi-Tenant Architecture", FaSitemap, "#2dd4bf"],
    ],
  },
  {
    title: "API Integrations",
    skills: [
      ["Groq API", FaBolt, "#f55036"],
      ["Google Gemini API", SiGooglegemini, "#8e75ff"],
      ["Email OTP", FaEnvelopeCircleCheck, "#fbbf24"],
      ["WhatsApp Business API", FaWhatsapp, "#25d366"],
    ],
  },
  {
    title: "DevOps & Development Tools",
    skills: [
      ["Git", FaGitAlt, "#f05032"],
      ["GitHub", FaGithub, "#ffffff"],
      ["Postman", SiPostman, "#ff6c37"],
      ["VS Code", VscVscode, "#2f9cf4"],
      ["Docker", FaDocker, "#2496ed"],
      ["CI/CD", FaArrowsRotate, "#a78bfa"],
      ["GitHub Actions", SiGithubactions, "#2088ff"],
    ],
  },
];

const aiTools = ["Claude", "ChatGPT"];

function Skills() {
  return (
    <section className="skills" id="skills">
      <h3 className="section-title">Technical Skills</h3>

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
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map(([name, Icon, color]) => (
                <span key={name}>
                  <Icon style={{ color: color || "var(--primary)" }} />
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="ai-strip">
        <div>
          <h4>AI Development Tools</h4>
          <p>Workflow accelerators used alongside core engineering practices</p>
        </div>

        <div className="skill-tags">
          {aiTools.map((tool) => (
            <span key={tool}>
              <FaRobot style={{ color: "var(--primary)" }} />
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;