"use client";

import Link from "next/link";
import { ArrowRight, Truck, Clock, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-pizza-dark">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80')",
        }}
      />
      <div className="hero-gradient absolute inset-0" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/10">
            <Star className="w-4 h-4 text-pizza-orange fill-pizza-orange" />
            <span>Livrare Mâncare în Dej, Cluj</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Pizza cu livrare
            <br />
            <span className="text-pizza-orange">la domiciliu</span>
            <br />
            sau la birou
          </h1>

          <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed max-w-lg">
            Comandă mâncare online din meniul nostru, iar noi îți livrăm
            preparatul preferat. Pizza, paste, burgeri și mult mai mult —
            totul proaspăt și delicios.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Link
              href="/meniu"
              className="cta-button inline-flex items-center justify-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-8 py-4 rounded-xl text-base font-bold transition-all"
            >
              Vezi Meniul Complet
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/meniu?category=pizza"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl text-base font-bold transition-all border border-white/20"
            >
              Comandă Pizza
            </Link>
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/10">
              <Truck className="w-5 h-5 text-pizza-orange" />
              <span className="text-white text-sm font-medium">
                Transport gratuit &gt; 50 Lei
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/10">
              <Clock className="w-5 h-5 text-pizza-orange" />
              <span className="text-white text-sm font-medium">
                Livrare 40–90 min
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 50L60 45C120 40 240 30 360 35C480 40 600 60 720 65C840 70 960 60 1080 50C1200 40 1320 30 1380 25L1440 20V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0V50Z"
            fill="var(--color-pizza-cream)"
          />
        </svg>
      </div>
    </section>
  );
}
