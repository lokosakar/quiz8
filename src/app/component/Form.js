"use client";

import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function Form() {
  const { updateUsername } = useContext(UserContext);
  const [input, setInput] = useState("");

  const submit = () => {
    if (input.trim() !== "") {
      updateUsername(input);
      setInput("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Update Username</h3>
      <input
        placeholder="Enter new username"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: 8,
          marginRight: 10,
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={submit}
        style={{
          padding: "8px 14px",
          background: "#1677ff",
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Update
      </button>
    </div>
  );
}
