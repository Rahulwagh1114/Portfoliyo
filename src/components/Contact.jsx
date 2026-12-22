import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import "./Contact.css";

const EMAIL = "rahulwagh1114@gmail.com";

const inquiryTypes = [
  "Freelance Project",
  "Job Opportunity",
  "Collaboration",
  "General Inquiry",
];

function Field({ label, required, children }) {
  return (
    <label className="field">
      <span>
        {label} {required && <b>*</b>}
      </span>
      {children}
    </label>
  );
}

function Select({ label, name, options }) {
  return (
    <Field label={label} required>
      <select name={name}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Field>
  );
}

function Contact() {
  const [type, setType] = useState(inquiryTypes[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));

    const body = Object.entries(data)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      type
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Let's Work Together</h2>
      <p className="section-subtitle">
        Have a project in mind, a job opportunity or a collaboration? Share your
        requirements and let's discuss.
      </p>

      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <p className="form-label">Inquiry Type</p>
        <div className="inquiry-types">
          {inquiryTypes.map((item) => (
            <button
              type="button"
              key={item}
              className={type === item ? "active" : ""}
              onClick={() => setType(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="form-row">
          <Field label="Full Name" required>
            <input name="Name" placeholder="Your full name" required />
          </Field>
          <Field label="Email Address" required>
            <input name="Email" type="email" placeholder="you@company.com" required />
          </Field>
        </div>

        {type === "Freelance Project" && (
          <>
            <div className="form-row">
              <Field label="Company Name (Optional)">
                <input name="Company" placeholder="Your business or startup" />
              </Field>
              <Select
                label="Project Type"
                name="Project Type"
                options={["E-commerce Website", "Portfolio Website", "Web App", "Billing Software", "Other"]}
              />
            </div>

            <div className="form-row">
              <Select
                label="Estimated Budget"
                name="Budget"
                options={["Let's Discuss", "Under ₹10,000", "₹10,000 - ₹50,000", "Above ₹50,000"]}
              />
              <Select
                label="Expected Timeline"
                name="Timeline"
                options={["Flexible", "Within 2 weeks", "1 month", "2-3 months"]}
              />
            </div>
          </>
        )}

        <Field label="Message" required>
          <textarea name="Message" rows="5" placeholder="Share your requirements..." required />
        </Field>

        <button type="submit" className="submit-btn">
          <Send size={18} />
          Send via Email
        </button>

        <p className="contact-note">{EMAIL} · Nagpur, Maharashtra, India</p>
      </motion.form>
    </section>
  );
}

export default Contact;