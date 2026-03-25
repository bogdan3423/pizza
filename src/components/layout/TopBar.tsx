"use client";

import { Phone, Truck, Clock } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-pizza-dark text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-1">
        <div className="flex items-center gap-4">
          <a
            href="tel:0740123456"
            className="flex items-center gap-1.5 hover:text-pizza-orange transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="font-medium">0740 123 456</span>
          </a>
          <span className="hidden sm:inline text-white/30">•</span>
          <a
            href="tel:0754654321"
            className="hidden sm:flex items-center gap-1.5 hover:text-pizza-orange transition-colors"
          >
            <span className="font-medium">0754 654 321</span>
          </a>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-pizza-orange" />
            <span>Transport gratuit la comenzi &gt; 50 Lei</span>
          </div>
          <span className="hidden md:inline text-white/30">•</span>
          <div className="hidden md:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-pizza-orange" />
            <span>Livrare: 40–90 min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
