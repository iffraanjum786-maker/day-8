import { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  const characterCount = text.length;
  const wordCount = text.trim() === ""
    ? 0
    : text.trim().split(/\s+/).length;

  return (
    <div className="counter-container">
      <h1>Live Character Counter</h1>

      <textarea
        placeholder="Enter Text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="6"
      />

      <div className="stats">
        <p><strong>Characters:</strong> {characterCount}</p>
        <p><strong>Words:</strong> {wordCount}</p>
      </div>
    </div>
  );
}

export default CharacterCounter;