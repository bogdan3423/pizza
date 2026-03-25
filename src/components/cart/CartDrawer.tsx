"use client";

import { useRouter } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import Image from "next/image";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const router = useRouter();
  const { items, total, itemCount, updateQuantity, removeItem, clearCart } = useCart();

  const handleCheckout = () => {
    onClose();
    router.push("/checkout");
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0 h-[100dvh]">
        {/* Header */}
        <SheetHeader className="px-4 sm:px-6 py-4 border-b border-gray-100 shrink-0">
          <SheetTitle className="flex items-center gap-2 text-pizza-dark">
            <ShoppingCart className="w-5 h-5 text-pizza-red" />
            Coșul Tău
            {itemCount > 0 && (
              <span className="text-sm font-normal text-pizza-gray">
                ({itemCount} {itemCount === 1 ? "produs" : "produse"})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
            <div className="w-24 h-24 bg-pizza-cream rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-12 h-12 text-pizza-red/40" />
            </div>
            <h3 className="text-lg font-bold text-pizza-dark mb-2">
              Coșul tău este gol
            </h3>
            <p className="text-pizza-gray text-sm mb-6 max-w-xs">
              Adaugă produse delicioase din meniul nostru și bucură-te de o masă pe cinste!
            </p>
            <Button
              onClick={() => {
                onClose();
                router.push("/meniu");
              }}
              className="bg-pizza-red hover:bg-pizza-red-dark text-white rounded-xl px-6"
            >
              Vezi Meniul
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 min-h-0">
              <div className="px-4 sm:px-6 py-4 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-3 p-3 bg-gray-50 rounded-xl"
                  >
                    {/* Product Image */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm text-pizza-dark truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="w-8 h-8 shrink-0 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors -mt-0.5 -mr-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-pizza-red font-bold text-sm mt-0.5">
                        {item.price.toFixed(2)} Lei
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-0.5 bg-white rounded-lg border border-gray-200">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-100 rounded-l-lg transition-colors active:bg-gray-200"
                          >
                            <Minus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-100 rounded-r-lg transition-colors active:bg-gray-200"
                          >
                            <Plus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-pizza-dark">
                          {(item.price * item.quantity).toFixed(2)} Lei
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t border-gray-100 px-4 sm:px-6 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] space-y-3 sm:space-y-4 bg-white shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-pizza-gray text-sm">Subtotal</span>
                <span className="font-bold text-lg text-pizza-dark">
                  {total.toFixed(2)} Lei
                </span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="font-semibold text-pizza-dark">Total</span>
                <span className="font-extrabold text-xl text-pizza-red">
                  {total.toFixed(2)} Lei
                </span>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full bg-pizza-red hover:bg-pizza-red-dark text-white rounded-xl h-12 sm:h-12 text-base font-bold cta-button active:scale-[0.98]"
              >
                Finalizează Comanda
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <button
                onClick={clearCart}
                className="w-full text-center text-sm text-pizza-gray hover:text-red-500 transition-colors py-2"
              >
                Golește coșul
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
