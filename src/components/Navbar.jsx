import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Contact", path: "#contact" },
  ];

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
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a href="/Rahul-Recent_compressed.pdf" download className="resume-btn">
          <Download size={18} />
          Resume
        </a>
      </div>

      <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}

export default Navbar;