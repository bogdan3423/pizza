"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Category } from "@/lib/firebase/firestore";

interface CategorySectionProps {
  categories: Category[];
}

export default function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section className="bg-pizza-cream py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-pizza-dark mb-3">
            Alege din <span className="text-pizza-red">meniul nostru</span>
          </h2>
          <p className="text-pizza-gray text-base md:text-lg max-w-xl mx-auto">
            De la pizza artizanală la deserturi delicioase, avem tot ce îți dorești
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/meniu?category=${category.slug}`}
              className="category-card group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                {/* Label */}
                <div className="p-3 text-center">
                  <h3 className="font-bold text-pizza-dark text-sm md:text-base group-hover:text-pizza-red transition-colors flex items-center justify-center gap-1">
                    {category.name}
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-pizza-red" />
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
