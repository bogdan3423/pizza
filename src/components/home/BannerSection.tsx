"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const banners = [
  {
    title: "Pizza 1+1",
    subtitle: "Comandă 2 pizza la preț special",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=300&fit=crop&q=80",
    link: "/meniu?category=pizza",
    bgColor: "from-red-600 to-orange-500",
  },
  {
    title: "Meniu Complet",
    subtitle: "Prânz sau cină – totul inclus",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=300&fit=crop&q=80",
    link: "/meniu",
    bgColor: "from-orange-600 to-amber-500",
  },
];

export default function BannerSection() {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {banners.map((banner) => (
            <Link
              key={banner.title}
              href={banner.link}
              className="group relative overflow-hidden rounded-2xl h-48 md:h-56 shadow-lg"
            >
              {/* Background Image */}
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor} opacity-80`} />
              {/* Content */}
              <div className="absolute inset-0 flex items-center p-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                    {banner.title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base mb-4">
                    {banner.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 text-white font-bold text-sm bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                    Vezi oferta
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
