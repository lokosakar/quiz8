"use client";

import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Header() {
  const { username } = useContext(UserContext);

  return (
    <header style={{ padding: 20, background: "#1677ff", color: "white" }}>
      <h2>Welcome, {username}!</h2>
    </header>
  );
}
