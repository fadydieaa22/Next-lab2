import "./globals.css";
import NavBar from "@/components/navbar";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <NavBar />
          <main className="container" style={{ paddingTop: 12 }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
