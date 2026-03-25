"use client";

import { Phone } from "lucide-react";

export default function FloatingPhone() {
  return (
    <a
      href="tel:0740123456"
      className="fixed bottom-24 sm:bottom-6 right-4 sm:right-6 z-30 w-12 h-12 sm:w-14 sm:h-14 bg-pizza-red hover:bg-pizza-red-dark text-white rounded-full flex items-center justify-center shadow-xl shadow-pizza-red/30 transition-all hover:scale-110 active:scale-95 md:bottom-8 md:right-8"
      aria-label="Sună-ne"
    >
      <Phone className="w-6 h-6" />
    </a>
  );
}
