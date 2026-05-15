import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactForm from "@/components/home/FloatingContactForm";
import { client } from "@/sanity/lib/client";
import "../../globals.css";

export const revalidate = 60; // 60 saniyede bir Sanity verilerini yenile

export const metadata: Metadata = {
  metadataBase: new URL('https://keskinenamelacademy.com'),
  title: "KEA Akademi | Keskin Emaye Akademisi",
  description: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi. Uygulamalı emaye eğitimleri, kurumsal danışmanlık ve sektörel uzmanlık.",
  keywords: ["emaye", "emaye eğitimi", "enamel academy", "keskin enamel", "emaye kursu", "emaye kaplama", "kurumsal emaye", "emaye sertifikası", "enamel training"],
  authors: [{ name: "KEA Akademi" }],
  creator: "KEA Akademi",
  publisher: "KEA Akademi",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    url: "https://keskinenamelacademy.com",
    title: "KEA Akademi | Keskin Emaye Akademisi",
    description: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi. Uzman kadromuzla sektöre değer katıyoruz.",
    siteName: "KEA Akademi",
    images: [
      {
        url: "/images/art-glass-metal-bg.png", // Ana sayfa görselimiz
        width: 1200,
        height: 630,
        alt: "KEA Akademi Emaye Eğitimi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KEA Akademi | Keskin Emaye Akademisi",
    description: "Türkiye'nin ve dünyanın öncü emaye eğitim akademisi.",
    images: ["/images/art-glass-metal-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function FrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await client.fetch(`*[_type == "siteSettings"][0]{
    phoneNumber,
    emailAddress,
    instagram,
    linkedin,
    facebook,
    youtube
  }`, {}, { next: { revalidate: 60 } });

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer contactData={siteSettings} />
      <FloatingContactForm />
    </>
  );
}

