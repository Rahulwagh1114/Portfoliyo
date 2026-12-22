import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa6";
import "./Education.css";

// Apni details yahan bhar. Logo public folder me rakh, jaise "/college.png"
const education = [
  {
    degree: "Bachelor of Technology in Computer Engineering",
    institute: "Smt. Radhikatai Pandav college of Engineering Nagpur",
    duration: "Aug 2023 – Jun 2026",
    score: "",
    logo: "",
    description: "",
  },
  {
    degree: "Diploma in Computer Engineering",
    institute: "Government Polytechnic Institute, Jintur",
    duration: " Aug 2021 – Jun 2023",
    score: "72.6 %",
    logo: "",
    description: "",
  },
  {
    degree: "12th (HSC)",
    institute: "Mahatma Jotirao Phule Junior College",
    duration: "2020 - 2021 ",
    score: "85.20 %",
    logo: "",
    description: "",
  },
  {
    degree: "10th (SSC)",
    institute: "Mahatma Jotirao Phule High School",
    duration: "2018 - 2019",
    score: "70.40 %",
    logo: "",
    description: "",
  },
];

function Logo({ src, alt }) {
  return src ? <img src={src} alt={alt} /> : <FaGraduationCap />;
}

function Education() {
  return (
    <section className="education" id="education">
      <h2 className="section-title">Education</h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={item.degree}>
            <div className="timeline-dot">
              <Logo src={item.logo} alt={item.institute} />
            </div>

            <motion.div
              className="edu-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="edu-header">
                <div className="edu-logo">
                  <Logo src={item.logo} alt={item.institute} />
                </div>
                <div>
                  <h3>{item.degree}</h3>
                  <h4>{item.institute}</h4>
                  <span>{item.duration}</span>
                </div>
              </div>

              {item.score && <strong>Score: {item.score}</strong>}
              <p>{item.description}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;