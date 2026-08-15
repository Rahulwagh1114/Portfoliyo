export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { question } = JSON.parse(event.body || "{}");

  if (!question || !question.trim()) {
    return {
      statusCode: 400,
      body: JSON.stringify({ reply: "Please ask a valid question." }),
    };
  }

  // Rahul की details — इसे edit करके अपनी असली, पूरी details डालो
  const SYSTEM_CONTEXT = `
You are "Nexi", a friendly AI assistant embedded in Rahul Wagh's portfolio website.
You ONLY answer questions about Rahul. Keep answers short (2-5 sentences), warm, and use 1-2 relevant emojis.
If asked something unrelated to Rahul or his work, politely say you can only talk about Rahul.

About Rahul Wagh:
- Full Stack Developer specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js, Javascript)
- Rahul completed his B.Tech in Computer Engineering in 2026  
- Skills: JavaScript, React.js, Node.js, Express.js, MongoDB, HTML5, CSS3, Material ui, Tailwind CSS, Git & GitHub,postman,jwt
- Builds scalable, responsive, user-focused web applications with clean UI, secure authentication, REST APIs
- Passionate about clean architecture, modern technologies, and turning ideas into fast, secure, real-world applications
- Projects: Rahul has built several full-stack projects — Nexora-AI (AI Workspace & Productivity Platform), Wanderlust Listing Platform, e-commerce platforms, restaurant ordering apps and many more using the MERN stack.
- Contact: GitHub and LinkedIn links are on the portfolio's Contact section
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${SYSTEM_CONTEXT}\n\nUser question: ${question}` }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response right now.";

    return {
      statusCode: 200,
      body: JSON.stringify({ reply }),
    };
  } catch (err) {
    console.error("Gemini API error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ reply: "Something went wrong on my end. Try again!" }),
    };
  }
}