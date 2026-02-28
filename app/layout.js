import "./globals.css";

export const metadata = {
  title: "PichaLink",
  description: "Book trusted local photographers, videographers, and editors fast.",
};

import { AuthProvider } from "./context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}