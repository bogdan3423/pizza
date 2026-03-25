"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Check,
  ArrowLeft,
  Truck,
  Clock,
  Star,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import {
  getDemoProductBySlug,
  getDemoProductsByCategory,
  getDemoCategories,
} from "@/lib/firebase/seed-data";
import ProductCard from "@/components/products/ProductCard";
import { toast } from "sonner";
import { useState, useMemo } from "react";

interface ProductDetailProps {
  slug: string;
}

export default function ProductDetail({ slug }: ProductDetailProps) {
  const product = getDemoProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const { addItem, isInCart, getItemQuantity } = useCart();
  const inCart = isInCart(product.id);
  const cartQuantity = getItemQuantity(product.id);

  const [quantity, setQuantity] = useState(1);

  const categories = getDemoCategories();
  const category = categories.find((c) => c.slug === product.categoryId);

  const relatedProducts = useMemo(() => {
    return getDemoProductsByCategory(product.categoryId)
      .filter((p) => p.id !== product.id)
      .slice(0, 4);
  }, [product.categoryId, product.id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
      });
    }
    toast.success(`${product.name} adăugat în coș!`, {
      description: `${quantity}x — ${(quantity * product.price).toFixed(2)} Lei`,
      duration: 2000,
    });
    setQuantity(1);
  };

  const incrementQty = () => setQuantity((q) => Math.min(q + 1, 20));
  const decrementQty = () => setQuantity((q) => Math.max(q - 1, 1));

  return (
    <div className="min-h-screen bg-pizza-cream">
      {/* Breadcrumb Header */}
      <div className="bg-pizza-dark">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Link href="/" className="hover:text-white transition-colors">
              Acasă
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/meniu" className="hover:text-white transition-colors">
              Meniu
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link
                  href={`/meniu?category=${category.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-pizza-orange truncate max-w-[200px]">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 pb-28 sm:pb-12">
        {/* Back link */}
        <Link
          href="/meniu"
          className="inline-flex items-center gap-2 text-pizza-gray hover:text-pizza-dark text-sm font-semibold mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Înapoi la meniu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-lg border border-gray-100">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {product.featured && (
                <div className="absolute top-4 left-4 bg-pizza-orange text-white text-sm font-bold px-3 py-1.5 rounded-xl shadow-md">
                  ⭐ Popular
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Category badge */}
            {category && (
              <Link
                href={`/meniu?category=${category.slug}`}
                className="inline-flex items-center self-start gap-1.5 bg-pizza-red/10 text-pizza-red text-xs font-bold px-3 py-1.5 rounded-full mb-4 hover:bg-pizza-red/20 transition-colors"
              >
                {category.name}
              </Link>
            )}

            {/* Product name */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-pizza-dark leading-tight mb-4">
              {product.name}
            </h1>

            {/* Weight badge */}
            {product.weight && (
              <div className="inline-flex items-center self-start gap-1.5 bg-gray-100 text-pizza-gray text-sm font-medium px-3 py-1.5 rounded-lg mb-5">
                <span className="text-base">⚖️</span> {product.weight}
              </div>
            )}

            {/* Description */}
            <p className="text-pizza-gray text-base md:text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-4xl md:text-5xl font-extrabold text-pizza-red">
                {product.price.toFixed(2)}
              </span>
              <span className="text-pizza-red font-bold text-xl ml-2">Lei</span>
            </div>

            {/* Quantity + Add to Cart - Desktop */}
            <div className="hidden sm:flex flex-row items-center gap-4 mb-8">
              {/* Quantity Selector */}
              <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                <button
                  onClick={decrementQty}
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-pizza-dark hover:bg-pizza-cream transition-colors disabled:opacity-30"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-lg text-pizza-dark tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={incrementQty}
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-pizza-dark hover:bg-pizza-cream transition-colors disabled:opacity-30"
                  disabled={quantity >= 20}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold transition-all active:scale-[0.97] shadow-md ${
                  inCart
                    ? "bg-pizza-green text-white hover:bg-green-600 shadow-green-500/20"
                    : "bg-pizza-red text-white hover:bg-pizza-red-dark shadow-pizza-red/20"
                }`}
              >
                {inCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>
                      În coș ({cartQuantity}) — Adaugă {quantity}
                    </span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>
                      Adaugă în coș — {(quantity * product.price).toFixed(2)}{" "}
                      Lei
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Spacer for mobile fixed bar */}
            <div className="h-4 sm:hidden" />

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-pizza-green/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-pizza-green" />
                </div>
                <div>
                  <p className="text-sm font-bold text-pizza-dark">
                    Livrare gratuită
                  </p>
                  <p className="text-xs text-pizza-gray">Peste 50 Lei</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-pizza-orange/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-pizza-orange" />
                </div>
                <div>
                  <p className="text-sm font-bold text-pizza-dark">
                    Livrare rapidă
                  </p>
                  <p className="text-xs text-pizza-gray">30-45 min</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-pizza-dark">
                    Ingrediente fresh
                  </p>
                  <p className="text-xs text-pizza-gray">Calitate premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Fixed Bottom CTA */}
        <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3">
            {/* Quantity Selector */}
            <div className="flex items-center gap-0.5 bg-gray-50 border border-gray-200 rounded-xl p-0.5 shrink-0">
              <button
                onClick={decrementQty}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-pizza-dark hover:bg-white transition-colors active:bg-gray-100 disabled:opacity-30"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-base text-pizza-dark tabular-nums">
                {quantity}
              </span>
              <button
                onClick={incrementQty}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-pizza-dark hover:bg-white transition-colors active:bg-gray-100 disabled:opacity-30"
                disabled={quantity >= 20}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-[15px] font-bold transition-all active:scale-[0.97] shadow-md ${
                inCart
                  ? "bg-pizza-green text-white shadow-green-500/20"
                  : "bg-pizza-red text-white shadow-pizza-red/20"
              }`}
            >
              {inCart ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Adaugă ({(quantity * product.price).toFixed(0)} Lei)</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>Adaugă — {(quantity * product.price).toFixed(2)} Lei</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 md:mt-20 mb-20 sm:mb-0">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-pizza-dark mb-1">
                  Produse <span className="text-pizza-red">similare</span>
                </h2>
                <p className="text-pizza-gray text-sm md:text-base">
                  Alte opțiuni din categoria {category?.name}
                </p>
              </div>
              {category && (
                <Link
                  href={`/meniu?category=${category.slug}`}
                  className="hidden sm:inline-flex items-center gap-1.5 text-pizza-red hover:text-pizza-red-dark font-bold text-sm transition-colors"
                >
                  Vezi toate
                  <ChevronRight className="w-4 h-4" />
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  className="animate-fadeInUp"
                  style={{
                    animationDelay: `${index * 0.08}s`,
                    animationFillMode: "backwards",
                  }}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
