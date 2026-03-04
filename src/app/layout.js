import "./style.css";

export const metadata = {
  title: "first to-do app",
  description: "by Rawipa C.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
