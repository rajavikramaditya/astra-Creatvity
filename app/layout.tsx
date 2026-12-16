import "@fontsource-variable/inter/index.css";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Afterform® — Independent Digital Studio",
  description:
    "Explore Afterform’s work in brand identity, digital experiences and motion design. Meet the studio and start a project.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
