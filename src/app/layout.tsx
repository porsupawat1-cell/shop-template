import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TemplateProvider from "@/providers/TemplateProvider";

export const metadata: Metadata = {
  title: "Shop Template",
  description: "Dynamic E-Commerce Website"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <TemplateProvider>

          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

        </TemplateProvider>
      </body>
    </html>
  );
}