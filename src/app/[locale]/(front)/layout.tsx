import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactForm from "@/components/home/FloatingContactForm";
import { client } from "@/sanity/lib/client";
import "../../globals.css";

export const metadata: Metadata = {
  title: "KEA Akademi | Keskin Emaye Akademisi",
  description: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi.",
};

export default async function FrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await client.fetch(`*[_type == "siteSettings"][0]{
    phoneNumber,
    emailAddress
  }`);

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer contactData={siteSettings} />
      <FloatingContactForm />
    </>
  );
}

