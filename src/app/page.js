"use client";

import { UserProvider } from "./context/UserContext";
import Header from "./component/Header";
import Form from "./component/Form";
import Footer from "./component/Footerr";

export default function HomePage() {
  return (
    <UserProvider>
      <div
        style={{
          maxWidth: 600,
          margin: "0 auto",
          background: "white",
          marginTop: 50,
          borderRadius: 8,
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <Header />
        <Form />
        <Footer />
      </div>
    </UserProvider>
  );
}
