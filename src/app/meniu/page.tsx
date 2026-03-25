"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import ProductCard from "@/components/products/ProductCard";
import { getDemoProducts, getDemoCategories } from "@/lib/firebase/seed-data";
import { Suspense } from "react";

function MenuContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const categories = getDemoCategories();
  const allProducts = getDemoProducts();

  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryParam || "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let products = allProducts;

    if (selectedCategory !== "all") {
      products = products.filter((p) => p.categoryId === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    return products;
  }, [selectedCategory, searchQuery, allProducts]);

  const currentCategory = categories.find((c) => c.slug === selectedCategory);
  const currentCategoryName = selectedCategory === "all"
    ? "Tot Meniul"
    : currentCategory?.name || "Meniu";

  const getCategoryProductCount = (slug: string) => {
    return allProducts.filter((p) => p.categoryId === slug).length;
  };

  return (
    <div className="min-h-screen bg-pizza-cream">
      {/* Page Header */}
      <div className="bg-pizza-dark">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="flex items-center gap-2 text-white/50 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Acasă</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/meniu" className="hover:text-white transition-colors">Meniu</Link>
            {selectedCategory !== "all" && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-pizza-orange">{currentCategoryName}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-2">
            {currentCategoryName}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl">
            {currentCategory?.description ||
              "Comandă online din meniul nostru, iar noi îți livrăm preparatul preferat la domiciliu sau birou."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar - Categories (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              <div className="p-4 bg-pizza-dark">
                <h3 className="text-white font-bold text-base">Categorii</h3>
              </div>
              <nav className="p-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all mb-1 ${
                    selectedCategory === "all"
                      ? "bg-pizza-red text-white shadow-sm"
                      : "text-pizza-dark hover:bg-pizza-cream"
                  }`}
                >
                  <span>Toate produsele</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === "all" ? "bg-white/20" : "bg-gray-100"
                  }`}>
                    {allProducts.length}
                  </span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all mb-1 ${
                      selectedCategory === cat.slug
                        ? "bg-pizza-red text-white shadow-sm"
                        : "text-pizza-dark hover:bg-pizza-cream"
                    }`}
                  >
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={cat.imageUrl}
                        alt={cat.name}
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>
                    <span className="flex-1 text-left">{cat.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      selectedCategory === cat.slug ? "bg-white/20" : "bg-gray-100"
                    }`}>
                      {getCategoryProductCount(cat.slug)}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search + Mobile Category Tabs */}
            <div className="mb-6 space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pizza-gray" />
                <Input
                  type="text"
                  placeholder="Caută produse..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-gray-200 bg-white text-base focus:ring-2 focus:ring-pizza-red/20 focus:border-pizza-red"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <X className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                )}
              </div>

              {/* Mobile Category Tabs */}
              <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 -mx-4 px-4" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    selectedCategory === "all"
                      ? "bg-pizza-red text-white shadow-md shadow-pizza-red/20"
                      : "bg-white text-pizza-dark hover:bg-gray-50 border border-gray-200"
                  }`}
                >
                  Toate
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      selectedCategory === cat.slug
                        ? "bg-pizza-red text-white shadow-md shadow-pizza-red/20"
                        : "bg-white text-pizza-dark hover:bg-gray-50 border border-gray-200"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Results info */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-pizza-gray text-sm">
                <span className="font-semibold text-pizza-dark">{filteredProducts.length}</span>{" "}
                {filteredProducts.length === 1 ? "produs" : "produse"}
                {searchQuery && (
                  <span>
                    {" "}pentru &quot;<strong className="text-pizza-red">{searchQuery}</strong>&quot;
                  </span>
                )}
              </p>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fadeInUp"
                    style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "backwards" }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <div className="w-24 h-24 bg-pizza-cream rounded-full flex items-center justify-center mx-auto mb-6">
                  <SlidersHorizontal className="w-10 h-10 text-pizza-gray/40" />
                </div>
                <h3 className="text-xl font-bold text-pizza-dark mb-2">
                  Niciun produs găsit
                </h3>
                <p className="text-pizza-gray mb-6">
                  Încearcă să modifici filtrele sau termenul de căutare.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-6 py-3 rounded-xl font-bold transition-all"
                >
                  Resetează filtrele
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-pizza-cream flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-pizza-red border-t-transparent"></div>
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  );
}
