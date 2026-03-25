"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Product } from "@/lib/firebase/firestore";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const inCart = isInCart(product.id);
  const quantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} adăugat în coș!`, {
      description: `${quantity + 1}x — ${((quantity + 1) * product.price).toFixed(2)} Lei`,
      duration: 2000,
    });
  };

  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-full">
      {/* Image */}
      <Link href={`/produs/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-gray-100 block">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="product-image object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.featured && (
          <div className="absolute top-3 left-3 bg-pizza-orange text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-md">
            ⭐ Popular
          </div>
        )}
        {product.weight && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs font-medium px-2 py-1 rounded-lg backdrop-blur-sm">
            {product.weight}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <Link href={`/produs/${product.slug}`} className="hover:text-pizza-red transition-colors">
            <h3 className="font-bold text-pizza-dark text-base mb-1 leading-tight">
              {product.name}
            </h3>
          </Link>
          <p className="text-pizza-gray text-sm line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price + Add Button */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
          <div>
            <span className="text-pizza-red font-extrabold text-lg">
              {product.price.toFixed(2)}
            </span>
            <span className="text-pizza-red font-semibold text-sm ml-1">Lei</span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-bold transition-all active:scale-95 ${
              inCart
                ? "bg-pizza-green text-white hover:bg-green-600 shadow-md shadow-green-500/20"
                : "bg-pizza-red text-white hover:bg-pizza-red-dark shadow-md shadow-pizza-red/20"
            }`}
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4" />
                <span>{quantity}x</span>
                <Plus className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Adaugă</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
