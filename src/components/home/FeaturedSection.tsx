"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/lib/firebase/firestore";
import ProductCard from "@/components/products/ProductCard";

interface FeaturedSectionProps {
  products: Product[];
}

export default function FeaturedSection({ products }: FeaturedSectionProps) {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-pizza-dark mb-2">
              Cele mai <span className="text-pizza-red">populare</span>
            </h2>
            <p className="text-pizza-gray text-base md:text-lg">
              Preparatele preferate de clienții noștri
            </p>
          </div>
          <Link
            href="/meniu"
            className="inline-flex items-center gap-2 text-pizza-red hover:text-pizza-red-dark font-bold text-sm transition-colors group"
          >
            Vezi tot meniul
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/meniu"
            className="cta-button inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-8 py-3.5 rounded-xl text-base font-bold transition-all"
          >
            Explorează Meniul Complet
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
