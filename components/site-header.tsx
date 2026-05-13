import Link from "next/link";
import { Phone, Sparkles } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-shell site-header__inner">
        <Link href="/" className="site-brand">
          <span className="site-brand__mark">
            <Sparkles size={18} />
          </span>
          <span className="site-brand__copy">
            <span className="site-brand__name">{siteConfig.name}</span>
            <span className="site-brand__tag">B2B Food Supply</span>
          </span>
        </Link>

        <nav className="site-nav hidden lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="btn-primary site-header__call" href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>
          <Phone size={17} />
          {siteConfig.phone}
        </a>
      </div>
    </header>
  );
}
