"use client";

import { useTemplate } from "@/providers/TemplateProvider";

export default function Footer() {
  const template = useTemplate();

  return (
    <footer
      id="footer"
      className="bg-[var(--store-primary)] p-8 text-center text-white"
    >
      <p>© {template.storeName} All rights reserved.</p>
    </footer>
  );
}
