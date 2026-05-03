import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormSaver – Save form data before browser timeouts kill it",
  description: "Browser extension that auto-saves form data every few seconds and restores it after timeouts, crashes, or accidental navigation."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="05ffe5a1-a0ec-41a6-bec5-81d1e501386e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
