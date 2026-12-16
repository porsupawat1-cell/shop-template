"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useTemplate } from "@/providers/TemplateProvider";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/#products" },
    { name: "Categories", href: "/#categories" },
  ];

  const template = useTemplate();

  return (
    <header className="sticky top-0 z-50 border-b bg-[var(--store-background)]">
      <nav
        className="mx-auto flex max-w-7xl
                      items-center justify-between p-5"
      >
        <Link
              href="/"
              className="text-2xl font-bold text-[color:var(--store-primary)]"
            >
              {template.storeName}
            </Link>

        {/* Desktop Menu */}
        <div className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ShoppingBag size={22} />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="flex flex-col gap-4
                        border-t p-5 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
