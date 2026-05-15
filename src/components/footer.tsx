import * as React from "react";
import Link from "next/link";
import { Clock, Twitter, Linkedin, Github } from "lucide-react";

type FooterLink = { label: string; href: string };

const PRODUCT_LINKS: FooterLink[] = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Comparison", href: "#comparison" },
  { label: "Changelog", href: "/changelog" },
];

const COMPANY_LINKS: FooterLink[] = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Press", href: "/press" },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security", href: "/security" },
  { label: "GDPR", href: "/gdpr" },
];

const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://twitter.com/tempo", icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com/company/tempo", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/tempo", icon: Github },
] as const;

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: FooterLink[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold tracking-wide text-white/90">
        {heading}
      </h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#050505]">
      <div className="container-marketing py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[oklch(0.555_0.163_48.998)] shadow-lg shadow-[oklch(0.555_0.163_48.998)]/30">
                <Clock className="size-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-semibold tracking-tight text-white">
                Tempo
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Modern workforce management for distributed teams. Time tracking,
              HR, and payroll in one platform.
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn heading="Product" links={PRODUCT_LINKS} />
          <FooterColumn heading="Company" links={COMPANY_LINKS} />
          <FooterColumn heading="Legal" links={LEGAL_LINKS} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/60">
            © 2026 Tempo. All rights reserved.
          </p>
          <p className="text-sm text-white/60">
            Built for distributed teams.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
