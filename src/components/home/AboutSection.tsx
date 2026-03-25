"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-12 md:py-16 bg-pizza-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                alt="Restaurant NostraPizza"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-pizza-red text-white p-4 md:p-6 rounded-2xl shadow-xl">
              <p className="text-2xl md:text-3xl font-extrabold">5+</p>
              <p className="text-sm font-medium text-white/80">ani de experiență</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-pizza-dark mb-4">
              Mâncarea este mai mult decât un{" "}
              <span className="text-pizza-red">preparat</span>
            </h2>
            <div className="relative pl-6 mb-6 border-l-4 border-pizza-orange">
              <Quote className="absolute -left-3 -top-2 w-6 h-6 text-pizza-orange bg-pizza-cream" />
              <p className="text-pizza-gray text-base leading-relaxed italic">
                Este despre gusturi, stări, pofte și momente de bucurie. Am ținut
                cont de toate acestea și ne-am pregătit pentru a-ți livra o
                experiență completă.
              </p>
            </div>
            <p className="text-pizza-gray text-base leading-relaxed mb-8">
              Comandă mâncare online și bucură-te de produsele noastre la tine
              acasă, sau vino în restaurantul nostru din Dej. Te asigurăm
              că suntem cea mai bună alegere atunci când vrei să mănânci pe
              saturate.
            </p>
            <Link
              href="/meniu"
              className="cta-button inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-8 py-3.5 rounded-xl font-bold transition-all"
            >
              Descoperă Meniul
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
