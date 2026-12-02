"use client";

import Image from "next/image";
import { PartnerDialog } from "@/components/partner-dialog";

const NAV_LINKS = [
  { href: "#the-problem", label: "The problem" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
] as const;

export function MozayxNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#FCF5EE]/[0.08] bg-[#000000]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="inline-flex items-center no-underline">
          <Image
            src="/logo.gif"
            alt="Mozayx"
            width={156}
            height={40}
            unoptimized
            className="h-9 w-auto object-contain sm:h-10"
            priority
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A9A7A0] no-underline transition-colors hover:text-[#FCF5EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <PartnerDialog
          triggerLabel="Get Early Access"
          triggerVariant="lime"
          triggerClassName="px-4 py-2 text-sm"
        />
      </div>
    </header>
  );
}
