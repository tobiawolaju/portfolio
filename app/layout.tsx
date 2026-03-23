import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tobiloba Awolaju | Web3 Developer (Game + AI)",
  description: "Web3 developer specializing in games & AI agents. Built World of Nads (Monad), Noogler (embodied AI). TypeScript, Solidity, Godot, Rust.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
