import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InsightGrid AI",
  description: "AI-powered data analyst workspace for computed dataset insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
