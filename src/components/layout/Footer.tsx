"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Pizza,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const menuLinks = [
  { href: "/meniu?category=pizza", label: "Pizza" },
  { href: "/meniu?category=paste", label: "Paste" },
  { href: "/meniu?category=burgeri", label: "Burgeri" },
  { href: "/meniu?category=salate", label: "Salate" },
  { href: "/meniu?category=deserturi", label: "Deserturi" },
  { href: "/meniu?category=bauturi", label: "Băuturi" },
];

const quickLinks = [
  { href: "/", label: "Acasă" },
  { href: "/meniu", label: "Meniu Complet" },
  { href: "/checkout", label: "Finalizează Comanda" },
];

export default function Footer() {
  return (
    <footer className="bg-pizza-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-pizza-red rounded-xl flex items-center justify-center">
                <Pizza className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight leading-none">
                  Nostra<span className="text-pizza-red">Pizza</span>
                </span>
                <span className="text-[10px] text-white/50 font-medium tracking-wider uppercase leading-none">
                  Dej, Cluj
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Mâncarea este mai mult decât un preparat, este despre gusturi,
              stări, pofte și momente de bucurie. Comandă online și
              bucură-te de preparatele noastre la tine acasă.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-pizza-red transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-pizza-red transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Meniu</h3>
            <ul className="space-y-2.5">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-pizza-orange transition-colors text-sm flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Link-uri Rapide</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-pizza-orange transition-colors text-sm flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-pizza-orange mt-0.5 shrink-0" />
                <div>
                  <a
                    href="tel:0740123456"
                    className="text-white/80 hover:text-white transition-colors text-sm block"
                  >
                    0740 123 456
                  </a>
                  <a
                    href="tel:0754654321"
                    className="text-white/80 hover:text-white transition-colors text-sm block"
                  >
                    0754 654 321
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-pizza-orange mt-0.5 shrink-0" />
                <a
                  href="mailto:contact@nostrapizza.ro"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  contact@nostrapizza.ro
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-pizza-orange mt-0.5 shrink-0" />
                <span className="text-white/80 text-sm">
                  Strada 1 Mai nr. 15,
                  <br />
                  Dej, Cluj, România
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-pizza-orange mt-0.5 shrink-0" />
                <div className="text-white/80 text-sm">
                  <p>
                    <span className="text-white/50">L–S:</span> 10:00 – 23:00
                  </p>
                  <p>
                    <span className="text-white/50">D:</span> 11:00 – 22:00
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} NostraPizza Dej. Toate drepturile rezervate.</p>
          <div className="flex items-center gap-4">
            <span>Transport gratuit la comenzi mai mari de 50 Lei</span>
            <span>•</span>
            <span>Livrare: 40–90 min</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
