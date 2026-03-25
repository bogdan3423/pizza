"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ShoppingCart, X, Pizza } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import CartDrawer from "@/components/cart/CartDrawer";

const navLinks = [
  { href: "/", label: "Acasă" },
  { href: "/meniu", label: "Meniu" },
  { href: "/meniu?category=pizza", label: "Pizza" },
  { href: "/meniu?category=paste", label: "Paste" },
  { href: "/meniu?category=burgeri", label: "Burgeri" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { itemCount, total } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/5" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-pizza-red rounded-xl flex items-center justify-center shadow-lg shadow-pizza-red/20 group-hover:scale-105 transition-transform">
                <Pizza className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-extrabold tracking-tight text-pizza-dark leading-none">
                  Nostra<span className="text-pizza-red">Pizza</span>
                </span>
                <span className="text-[10px] md:text-xs text-pizza-gray font-medium tracking-wider uppercase leading-none">
                  Dej, Cluj
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-semibold text-pizza-dark hover:text-pizza-red transition-colors rounded-lg hover:bg-pizza-cream"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Cart Button + Mobile Menu */}
            <div className="flex items-center gap-2">
              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-3 sm:px-4 py-2.5 rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:shadow-pizza-red/20 active:scale-95 min-h-[44px]"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden sm:inline">
                  {total > 0 ? `${total.toFixed(2)} Lei` : "Coș"}
                </span>
                {itemCount > 0 && (
                  <span className="cart-badge absolute -top-2 -right-2 w-5 h-5 bg-pizza-orange text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                    {itemCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-pizza-dark" />
                ) : (
                  <Menu className="w-6 h-6 text-pizza-dark" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-100 py-4 animate-fadeInUp">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-3 text-base font-semibold text-pizza-dark hover:text-pizza-red hover:bg-pizza-cream rounded-xl transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/checkout"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2 px-4 py-3 text-base font-semibold text-white bg-pizza-red hover:bg-pizza-red-dark rounded-xl transition-colors text-center"
                >
                  Finalizează Comanda
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
