"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

interface MobileMenuProps {
  links: { label: string; href: string }[];
}

export default function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center hover:bg-ink hover:text-paper"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
      </button>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-ink bg-paper px-5 pb-6 pt-4">
          <form action="/products" role="search" className="flex">
            <input type="search" name="q" placeholder="Search products" aria-label="Search products" className="input" />
            <button type="submit" className="btn btn-ink" aria-label="Search">
              <Search size={18} aria-hidden />
            </button>
          </form>
          <ul className="mt-4">
            {links.map((link) => (
              <li key={link.href} className="border-t border-ink/15">
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl font-bold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
