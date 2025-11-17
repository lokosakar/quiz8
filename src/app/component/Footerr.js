"use client";

import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Footer() {
  const { username } = useContext(UserContext);

  return (
    <footer
      style={{
        padding: 20,
        background: "#f0f0f0",
        marginTop: 30,
        textAlign: "center",
      }}
    >
      Logged in as <b>{username}</b>
    </footer>
  );
}
