import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<
    Array<{ user: string; text: string; reactions: string[] }>
  >([]);

  const pastel = {
    bg: "#FFF6FB",
    panel: "#FFFFFF",
    bubble: "#FFE3F2",
    accent: "#FF8BCB",
    text: "#5A4A52",
  };

  const sendMessage = () => {
    if (!text.trim()) return;
    setMessages([...messages, { user: name, text, reactions: [] }]);
    setText("");
  };

  const reactToMessage = (index: number, emoji: string) => {
    const updated = [...messages];
    updated[index].reactions.push(emoji);
    setMessages(updated);
  };

  // Pantalla inicial
  if (!started) {
    return (
      <div
        style={{
          height: "100vh",
          background: pastel.bg,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <h1 style={{ color: pastel.accent, fontWeight: "bold", fontSize: "32px" }}>
          Rinconcito Seguro 🌸
        </h1>

        <input
          placeholder="Escribe tu nombre..."
          style={{
            padding: "12px 20px",
            borderRadius: "20px",
            border: `2px solid ${pastel.accent}`,
            width: "260px",
            outline: "none",
          }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={() => name.trim() && setStarted(true)}
          style={{
            padding: "12px 30px",
            background: pastel.accent,
            border: "none",
            borderRadius: "20px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Entrar
        </button>
      </div>
    );
  }

  // Pantalla principal del chat
  return (
    <div
      style={{
        height: "100vh",
        background: pastel.bg,
        display: "flex",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      <h2 style={{ color: pastel.accent, fontWeight: "bold", marginBottom: "10px" }}>
        Bienvenida, {name} 💖
      </h2>

      <div
        style={{
          flex: 1,
          background: pastel.panel,
          borderRadius: "18px",
          padding: "15px",
          overflowY: "auto",
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              background: pastel.bubble,
              padding: "12px 16px",
              borderRadius: "16px",
            }}
          >
            <p style={{ margin: 0, color: pastel.accent, fontWeight: "600" }}>
              {m.user}
            </p>
            <p style={{ margin: "4px 0 8px", color: pastel.text }}>{m.text}</p>

            <div style={{ display: "flex", gap: "8px" }}>
              {["❤️", "⭐", "🌈", "😊"].map((r) => (
                <button
                  key={r}
                  onClick={() => reactToMessage(i, r)}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "20px",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            {m.reactions.length > 0 && (
              <div style={{ marginTop: "6px", fontSize: "18px" }}>
                {m.reactions.join(" ")}
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", marginTop: "10px", gap: "10px" }}>
        <input
          placeholder="Escribe un mensaje..."
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "20px",
            border: `2px solid ${pastel.accent}`,
            outline: "none",
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "12px 18px",
            background: pastel.accent,
            borderRadius: "20px",
            border: "none",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
