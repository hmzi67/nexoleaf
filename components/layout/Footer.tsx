"use client";

import Link from "next/link";
import { Leaf, Contact2, Terminal, MessageCircle, MapPin } from "lucide-react";
import { footerLinks } from "@/lib/data/footer";

const socialIcons = [
  { label: "LinkedIn", icon: Contact2, href: "#" },
  { label: "GitHub", icon: Terminal, href: "#" },
  { label: "Discord", icon: MessageCircle, href: "#" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
              <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
                <Leaf className="size-4" />
              </span>
              Nexoleaf
            </Link>
            <p className="max-w-xs text-sm text-foreground-secondary">
              Practical, mentor-led training and development in AI, data
              science, and future technologies — for students, engineers, and
              career changers.
            </p>

            <a
              href="mailto:hello@nexoleaf.io"
              className="text-lg font-semibold text-foreground transition-colors hover:text-brand-secondary"
            >
              hello@nexoleaf.io
            </a>

            <p className="flex items-start gap-2 text-sm text-foreground-secondary">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-secondary" />
              1822 Innovation Ave, Suite 400
              <br />
              Austin, TX 78701
            </p>

            <div className="mt-2 flex gap-3">
              {socialIcons.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-foreground-secondary transition-colors hover:border-brand-secondary hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Quick Links" links={footerLinks.quickLinks} />
          <FooterColumn title="Resources" links={footerLinks.resources} />
          <FooterColumn title="Legal" links={footerLinks.legal} />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground-secondary">
            © {new Date().getFullYear()} Nexoleaf. All rights reserved.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-sm items-center gap-2"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              aria-label="Email for newsletter"
              className="w-full rounded-full border border-border bg-surface-secondary px-4 py-2 text-sm text-foreground placeholder:text-foreground-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-4 py-2 text-sm font-semibold text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none -mb-[0.06em] w-full overflow-hidden select-none"
      >
        <p className="translate-y-[28%] text-center text-[19vw] leading-none font-bold tracking-tighter text-foreground/[0.05] sm:text-[16vw]">
          Nexoleaf
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-semibold text-foreground">{title}</span>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
