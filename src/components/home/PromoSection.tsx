"use client";

import Link from "next/link";
import { Truck, Percent, UtensilsCrossed, ArrowRight } from "lucide-react";

const promos = [
  {
    icon: Truck,
    title: "Transport Gratuit",
    description: "La comenzile mai mari de 50 Lei*",
    link: "/meniu",
    color: "bg-green-50 text-green-600 border-green-100",
    iconBg: "bg-green-100",
  },
  {
    icon: Percent,
    title: "Oferte Speciale",
    description: "Reduceri zilnice la produsele selectate",
    link: "/meniu",
    color: "bg-orange-50 text-orange-600 border-orange-100",
    iconBg: "bg-orange-100",
  },
  {
    icon: UtensilsCrossed,
    title: "Meniuri Complete",
    description: "Meniuri personalizate pentru prânz sau cină",
    link: "/meniu",
    color: "bg-red-50 text-red-600 border-red-100",
    iconBg: "bg-red-100",
  },
];

export default function PromoSection() {
  return (
    <section className="py-12 md:py-16 bg-pizza-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {promos.map((promo) => (
            <Link
              key={promo.title}
              href={promo.link}
              className={`group flex items-center gap-4 p-5 md:p-6 rounded-2xl border ${promo.color} hover:shadow-lg transition-all duration-300`}
            >
              <div
                className={`w-14 h-14 ${promo.iconBg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
              >
                <promo.icon className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-pizza-dark text-base mb-0.5">
                  {promo.title}
                </h3>
                <p className="text-pizza-gray text-sm">{promo.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-pizza-gray opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
