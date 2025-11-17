import "./globals.css";

export const metadata = {
  title: "Quiz 8 - Context API",
  description: "useContext demo"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: "#f5f5f5" }}>{children}</body>
    </html>
  );
}
