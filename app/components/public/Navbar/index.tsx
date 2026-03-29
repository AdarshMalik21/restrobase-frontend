"use client";

import { useState } from "react";
import { SiteContent } from "@/app/types/site";

interface NavbarProps {
  data: Pick<SiteContent, "name">;
}

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ data }: NavbarProps) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#f4c95d]/95 backdrop-blur-sm border-b border-[#e7e393]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <a href="#hero" className="text-xl font-bold text-[#04030f]">
          {data.name}
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#854d27] hover:text-[#04030f] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm bg-[#dd7230] text-[#04030f] px-4 py-2 rounded-full hover:bg-[#854d27] hover:text-[#f4c95d] transition-colors"
          >
            Book a table
          </a>
        </div>

        {/* Mobile hamburger button */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden text-[#854d27] text-lg"
        >
          {open ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 py-4 bg-[#f4c95d] border-t border-[#e7e393]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-[#854d27] hover:text-[#04030f] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-sm bg-[#dd7230] text-[#04030f] px-4 py-2 rounded-full text-center hover:bg-[#854d27] hover:text-[#f4c95d] transition-colors"
          >
            Book a table
          </a>
        </div>
      )}
    </nav>
  );
}