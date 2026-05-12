import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NagBlock — Stop Mobile App Install Prompts",
  description: "Browser extension that bypasses mobile website app-install nags and restrictions. Browse freely without being forced to download apps."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5108cf9c-9244-4e7e-9ae7-b39fd1469b72"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
