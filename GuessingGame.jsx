import { useState } from "react";

function getSecret() {
  return Math.floor(Math.random() * 100) + 1;
}

export default function GuessingGame() {
  const [secret, setSecret] = useState(getSecret);
  const [input, setInput] = useState("");
  const [hint, setHint] = useState(null);   // 'low' | 'high' | 'win'
  const [attempts, setAttempts] = useState(0);

  const won = hint === "win";

  function guess() {
    const val = parseInt(input);
    if (!val || val < 1 || val > 100) return;
    const next = attempts + 1;
    setAttempts(next);
    setInput("");
    if (val < secret) setHint("low");
    else if (val > secret) setHint("high");
    else setHint("win");
  }

  function reset() {
    setSecret(getSecret());
    setInput("");
    setHint(null);
    setAttempts(0);
  }

  const hintContent = {
    null: { text: "Enter a number and press Go", style: styles.hintEmpty },
    low:  { text: "📈 Too low! Go higher.",       style: styles.hintLow  },
    high: { text: "📉 Too high! Go lower.",       style: styles.hintHigh },
    win:  { text: `🎉 Got it in ${attempts} attempt${attempts !== 1 ? "s" : ""}!`, style: styles.hintWin },
  }[hint];

  return (
    <div style={styles.wrap}>
      <h2 style={styles.h2}>Guess the Number</h2>
      <p style={styles.sub}>I'm thinking of a number...</p>
      <div style={styles.badge}>1 — 100</div>

      <div style={styles.row}>
        <input
          type="number"
          min={1} max={100}
          placeholder="Your guess"
          value={input}
          disabled={won}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && guess()}
          style={styles.input}
        />
        <button onClick={guess} disabled={won} style={{ ...styles.btn, ...styles.btnGuess }}>
          Go
        </button>
        <button onClick={reset} style={{ ...styles.btn, ...styles.btnReset }}>
          ↺
        </button>
      </div>

      <div style={{ ...styles.hint, ...hintContent.style }}>
        {hintContent.text}
      </div>

      <p style={styles.attempts}>
        Attempts: <strong>{attempts}</strong>
      </p>
    </div>
  );
}

const styles = {
  wrap: {
    fontFamily: "'Segoe UI', sans-serif",
    maxWidth: 340,
    margin: "2rem auto",
    padding: "2rem 1.5rem",
    textAlign: "center",
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
  },
  h2:       { fontSize: 22, fontWeight: 700, marginBottom: 4, color: "#111" },
  sub:      { fontSize: 13, color: "#888", marginBottom: 16 },
  badge:    { display: "inline-block", background: "#f3f4f6", borderRadius: 999,
              padding: "4px 14px", fontSize: 12, fontWeight: 600, color: "#666",
              marginBottom: 20, letterSpacing: 1 },
  row:      { display: "flex", gap: 8, marginBottom: 12 },
  input:    { flex: 1, padding: "10px 14px", borderRadius: 10, border: "1px solid #e0e0e0",
              fontSize: 16, outline: "none", MozAppearance: "textfield" },
  btn:      { padding: "10px 14px", borderRadius: 10, border: "none",
              fontSize: 14, fontWeight: 600, cursor: "pointer" },
  btnGuess: { flex: 1, background: "#4f46e5", color: "#fff" },
  btnReset: { background: "#f3f4f6", color: "#555" },
  hint:     { padding: "12px 16px", borderRadius: 10, fontSize: 14,
              fontWeight: 600, marginBottom: 12, minHeight: 44,
              display: "flex", alignItems: "center", justifyContent: "center" },
  hintEmpty:{ background: "#f3f4f6", color: "#888", fontWeight: 400, fontSize: 13 },
  hintLow:  { background: "#fef3c7", color: "#92400e" },
  hintHigh: { background: "#dbeafe", color: "#1e3a5f" },
  hintWin:  { background: "#d1fae5", color: "#065f46", fontSize: 15 },
  attempts: { fontSize: 13, color: "#888" },
};
