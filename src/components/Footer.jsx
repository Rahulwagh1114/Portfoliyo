import "./Footer.css";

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

function Footer() {
  return (
    <footer className="footer">
      <div className="footerData">
      <div>
         <a href="#home" className="logo">
        Rahul <span>Wagh</span>
      </a>
      <h2 className="subTitleFooter">Software Developer & Freelancer</h2>
      <p>Building modern, scalable web applications that help <br/> businesses to solve real-world problems and <br/> turn ideas into digital success.</p>
      </div>
      <div className="footerLinks">
         {navLinks.map((link,index)=>(
         <a key={index} href={link.path}>{link.name}</a>
         ))}
      </div>
      <div>
        {socials}
      </div>
      </div>

      <p>
        © 2026 Rahul Wagh. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;