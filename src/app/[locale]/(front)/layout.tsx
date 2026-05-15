import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactForm from "@/components/home/FloatingContactForm";
import "../../globals.css";

export const metadata: Metadata = {
  title: "KEA Akademi | Keskin Emaye Akademisi",
  description: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi.",
};

export default function FrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
      <FloatingContactForm />
    </>
  );
}

