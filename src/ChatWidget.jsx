import { useState, useRef, useEffect } from "react";
import {
  Bot, X, Send, User, Code2, FolderOpen, Briefcase,
  GraduationCap, Mail, RotateCw, Minus, Paperclip,
  CheckCheck, Sparkles,
} from "lucide-react";
import "./ChatWidget.css";

const ABOUT = {
  greeting: "Hi! I'm Nexi Rahul's Ai Assistant 👋",
  bio: "Rahul wagh is a MERN Stack Developer passionate about building scalable web applications and amazing user experiences.",
  points: [
    "🎓 B.Tech in Computer Engineering",
    "💻 Full Stack Developer (MERN)",
    "🚀 Love to build real-world projects",
    "🌱 Always learning new technologies",
  ],
};

const SKILLS = [
  { name: "MongoDB", color: "#4DB33D" },
  { name: "Express.js", color: "#A0A0A0" },
  { name: "React.js", color: "#61DAFB" },
  { name: "Node.js", color: "#3C873A" },
  { name: "JavaScript", color: "#F0DB4F" },
  { name: "HTML5", color: "#E44D26" },
  { name: "CSS3", color: "#2965F1" },
  { name: "Tailwind CSS", color: "#38BDF8" },
  { name: "Git & GitHub", color: "#F05032" },
];

const QUICK_ACTIONS = [
  { key: "about", label: "About Rahul", icon: User },
  { key: "skills", label: "Skills", icon: Code2 },
  { key: "projects", label: "Projects", icon: FolderOpen },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "contact", label: "Contact", icon: Mail },
];

const BOTTOM_ACTIONS = [
  { key: "projects", label: "Projects", icon: FolderOpen },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "contact", label: "Contact", icon: Mail },
];

function localAnswer(key) {
  switch (key) {
    case "about":
      return { type: "about" };
    case "skills":
      return { type: "skills" };
    case "projects":
      return { type: "text", text: "📁 Rahul has built several full-stack projects — Nexora-AI (AI Workspace & Productivity Platform), Wanderlust Listing Platform, e-commerce platforms, restaurant ordering apps and many more using the MERN stack." };
    case "experience":
      return { type: "text", text: "💼 Rahul is MERN Stack Developer who has hands-on experience building full-stack web applications, REST APIs, authentication systems, database-driven applications, and responsive user interfaces." };
    case "education":
      return { type: "text", text: "🎓 Rahul completed his B.Tech in Computer Engineering in 2026. His technical focus includes MERN Stack development, JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL." };
    case "contact":
      return { type: "text", text: "📬 You can reach Rahul via the Contact section on this portfolio, or Email / LinkedIn." };
    default:
      return { type: "text", text: "Ask me anything about Rahul!" };
  }
}

function timeNow() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

async function askNexi(question) {
  try {
    const res = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    if (!res.ok) throw new Error("bad response");
    const data = await res.json();
    return data.reply || "Sorry, I couldn't find that. Try asking differently!";
  } catch {
    return "I'm having trouble reaching my brain right now 🧠⚡ — try again in a bit!";
  }
}

function NexiAvatar({ size = 40 }) {
  return (
    <div className="nexi-avatar" style={{ width: size, height: size }}>
      <div className="nexi-avatar-inner">
        <Bot className="nexi-avatar-icon" size={size * 0.55} strokeWidth={1.8} />
      </div>
      <span className="nexi-avatar-dot" />
    </div>
  );
}

function QuickPill({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="nexi-quick-pill">
      <Icon size={15} className="nexi-quick-pill-icon" />
      <span>{label}</span>
    </button>
  );
}

function BotBubble({ children, time }) {
  return (
    <div className="nexi-bot-row">
      <NexiAvatar size={28} />
      <div className="nexi-bot-col">
        <div className="nexi-bot-bubble">{children}</div>
        {time && <div className="nexi-bot-time">{time}</div>}
      </div>
    </div>
  );
}

function UserBubble({ text, time }) {
  return (
    <div className="nexi-user-row">
      <div className="nexi-user-col">
        <div className="nexi-user-bubble">{text}</div>
        <div className="nexi-user-time">
          {time}
          <CheckCheck size={13} className="nexi-check-icon" />
        </div>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function pushUser(text) {
    setMessages((m) => [...m, { role: "user", text, time: timeNow() }]);
  }
  function pushBot(payload) {
    setMessages((m) => [...m, { role: "bot", time: timeNow(), ...payload }]);
  }

  function handleQuickAction(key, label) {
    setStarted(true);
    pushUser(label);
    setTyping(true);
    setTimeout(() => {
      pushBot(localAnswer(key));
      setTyping(false);
    }, 550);
  }

  async function handleSend(e) {
    e?.preventDefault();
    const q = input.trim();
    if (!q) return;
    setStarted(true);
    pushUser(q);
    setInput("");
    setTyping(true);
    const reply = await askNexi(q);
    pushBot({ type: "text", text: reply });
    setTyping(false);
  }

  function resetChat() {
    setMessages([]);
    setStarted(false);
  }

  return (
    <div className="nexi-widget">
      {!open && (
        <button onClick={() => setOpen(true)} className="nexi-fab" aria-label="Open Nexi chat assistant">
          <span className="nexi-fab-ring" />
          <div className="nexi-fab-inner">
            <Bot className="nexi-avatar-icon" size={30} strokeWidth={1.8} />
          </div>
        </button>
      )}

      {open && (
        <div className="nexi-panel">
          <div className="nexi-header">
            <div className="nexi-header-left">
              <NexiAvatar size={38} />
              <div>
                <div className="nexi-header-title">
                  Nexi <Sparkles size={14} className="nexi-sparkle" />
                </div>
                <div className="nexi-header-sub"> Rahul's AI Portfolio Assistant.</div>
              </div>
            </div>
            <div className="nexi-header-actions">
              {started && (
                <button onClick={resetChat} className="nexi-icon-btn" aria-label="Restart chat">
                  <RotateCw size={15} />
                </button>
              )}
              <button onClick={() => setOpen(false)} className="nexi-icon-btn" aria-label="Minimize">
                <Minus size={15} />
              </button>
              <button onClick={() => setOpen(false)} className="nexi-icon-btn" aria-label="Close chat">
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="nexi-status">
            <span className="nexi-status-dot" />
            Nexi is online and ready to help!
          </div>

          <div ref={scrollRef} className="nexi-body">
            {!started ? (
              <div className="nexi-welcome">
                <h2 className="nexi-welcome-title">{ABOUT.greeting}</h2>
                <p className="nexi-welcome-desc">
                  I can help you know more about <span className="nexi-highlight">Rahul Wagh's</span> skills, projects, experience and more.
                </p>
                <div className="nexi-quick-grid">
                  {QUICK_ACTIONS.map((a) => (
                    <QuickPill key={a.key} icon={a.icon} label={a.label} onClick={() => handleQuickAction(a.key, a.label)} />
                  ))}
                </div>
                <div className="nexi-welcome-footer">Ask me anything about Rahul!</div>
              </div>
            ) : (
              <div className="nexi-chat">
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    <UserBubble key={i} text={m.text} time={m.time} />
                  ) : (
                    <BotBubble key={i} time={m.time}>
                      {m.type === "about" && (
                        <>
                          <p className="nexi-bold">{ABOUT.greeting}</p>
                          <p>{ABOUT.bio}</p>
                          <ul className="nexi-list">
                            {ABOUT.points.map((p, idx) => <li key={idx}>{p}</li>)}
                          </ul>
                        </>
                      )}
                      {m.type === "skills" && (
                        <>
                          <p>Here are Rahul's top skills 👇</p>
                          <div className="nexi-skills-wrap">
                            {SKILLS.map((s) => (
                              <span key={s.name} className="nexi-skill-pill">
                                <span className="nexi-skill-dot" style={{ background: s.color }} />
                                {s.name}
                              </span>
                            ))}
                          </div>
                        </>
                      )}
                      {m.type === "text" && <p>{m.text}</p>}
                    </BotBubble>
                  )
                )}

                {typing && (
                  <div className="nexi-bot-row">
                    <NexiAvatar size={28} />
                    <div className="nexi-typing">
                      <span className="nexi-typing-dot" />
                      <span className="nexi-typing-dot" />
                      <span className="nexi-typing-dot" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {started && (
            <div className="nexi-bottom-actions">
              {BOTTOM_ACTIONS.map((a) => (
                <button key={a.key} onClick={() => handleQuickAction(a.key, a.label)} className="nexi-bottom-pill">
                  <a.icon size={13} />
                  {a.label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSend} className="nexi-input-row">
            <button type="button" className="nexi-attach-btn" aria-label="Attach">
              <Paperclip size={16} />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="nexi-input"
            />
            <button type="submit" disabled={!input.trim()} className="nexi-send-btn" aria-label="Send">
              <Send size={14} />
            </button>
          </form>

          <p className="nexi-footer-note">Thank u to connecting Rahul's Ai Assistant.</p>
        </div>
      )}
    </div>
  );
}