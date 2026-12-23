import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { name: "About", path: "#home" },
  { name: "Skills", path: "#skills" },
  { name: "Work", path: "#projects" },
  { name: "Services", path: "#services" },
 { name: "Education", path: "#education" },
  { name: "Contact", path: "#contact" },
];

const socialLinks = [
  { icon: "fa-linkedin-in", url: "https://linkedin.com/in/Rahulwagh1114" },
  { icon: "fa-github", url: "https://github.com/Rahulwagh1114" },
  { icon: "fa-leetcode", url: "https://leetcode.com/u/rahulwagh1114" },
];

const socials = (
  <div className="connectLinks">
    {socialLinks.map((s) => (
      <a key={s.icon} href={s.url} target="_blank" rel="noreferrer">
        <i className={`fa-brands ${s.icon}`}></i>
      </a>
    ))}
  </div>
);


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const [active, setActive] = useState("#home");

useEffect(() => {
  const handleScroll = () => {
    let current = "#home";
    let currentTop = -Infinity;

    navLinks.forEach(({ path }) => {
      const section = document.querySelector(path);
      if (!section) return;

      const top = section.getBoundingClientRect().top;
      if (top <= 150 && top > currentTop) {
        current = path;
        currentTop = top;
      }
    });

    // page ke end par last link (Contact) active
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
      current = "#contact";
    }

    setActive(current);
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Rahul <span>Wagh</span>
      </a>

      <div className={isOpen ? "nav-links active" : "nav-links"}>
       {navLinks.map((link) => (
  <a
    key={link.name}
    href={link.path}
    className={active === link.path ? "current" : ""}
    onClick={() => setIsOpen(false)}
  >
    {link.name}
  </a>
))}

        <div className="mobile-actions">
          <button className="btn hire-btn">Hire Me</button>
          {socials}
        </div>
      </div>

      <div className="resumeDiv">
        {socials}
        <button className="btn btn-outline">Hire Me</button>
      </div>

      <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}

export default Navbar;