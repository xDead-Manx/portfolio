import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";

import "./globals.css";


export const metadata: Metadata = {
  title: "Andres Marquez Dev",
  description: "Welcome to my portfolio!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar /> 
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
