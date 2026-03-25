"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  Banknote,
  Truck,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  User,
  FileText,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    total,
    itemCount,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const deliveryFee = total >= 50 ? 0 : 10;
  const grandTotal = total + deliveryFee;

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Numele este obligatoriu";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Numărul de telefon este obligatoriu";
    } else if (!/^(07\d{8}|02\d{8}|\+407\d{8})$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Număr de telefon invalid";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Adresa de livrare este obligatorie";
    } else if (formData.address.trim().length < 10) {
      newErrors.address = "Te rugăm să introduci adresa completă";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;
    if (items.length === 0) {
      toast.error("Coșul tău este gol!");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        notes: formData.notes,
        paymentMethod: "cash" as const,
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        total: grandTotal,
      };

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Eroare la plasarea comenzii");
      }

      setOrderId(data.orderId || "NP-" + Date.now());
      setOrderPlaced(true);
      clearCart();
      toast.success("Comanda a fost plasată cu succes!");
    } catch (error) {
      console.error("Order error:", error);
      toast.error("Eroare la plasarea comenzii. Te rugăm să încerci din nou.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Order Confirmation Screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-pizza-cream flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 md:p-12 text-center animate-fadeInUp">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-pizza-dark mb-3">
            Comanda a fost plasată!
          </h1>
          <p className="text-pizza-gray mb-2">
            Mulțumim pentru comandă! Vei fi contactat în curând pentru confirmare.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-pizza-gray">Număr comandă</p>
            <p className="text-lg font-bold text-pizza-dark">{orderId}</p>
          </div>
          <p className="text-sm text-pizza-gray mb-6">
            Plata se face <strong>cash la livrare</strong>.
            <br />
            Livrare estimată: <strong>40–90 minute</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => router.push("/")}
              variant="outline"
              className="flex-1 rounded-xl h-12"
            >
              Înapoi Acasă
            </Button>
            <Button
              onClick={() => router.push("/meniu")}
              className="flex-1 bg-pizza-red hover:bg-pizza-red-dark rounded-xl h-12"
            >
              Comandă din nou
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-pizza-cream flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-pizza-cream rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-pizza-red/40" />
          </div>
          <h1 className="text-2xl font-extrabold text-pizza-dark mb-3">
            Coșul tău este gol
          </h1>
          <p className="text-pizza-gray mb-6">
            Adaugă produse din meniul nostru înainte de a finaliza comanda.
          </p>
          <Link
            href="/meniu"
            className="cta-button inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-8 py-3.5 rounded-xl font-bold transition-all"
          >
            Vezi Meniul
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pizza-cream">
      {/* Header */}
      <div className="bg-pizza-dark py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4">
          <Link
            href="/meniu"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-4 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la meniu
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Finalizează Comanda
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 pb-36 lg:pb-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Details */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-pizza-dark mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-pizza-red" />
                  Date de Livrare
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-pizza-dark">
                      Nume complet *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pizza-gray" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="ex: Ion Popescu"
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({ ...formData, customerName: e.target.value })
                        }
                        className={`pl-10 h-12 rounded-xl ${
                          errors.customerName ? "border-red-500 focus:ring-red-500/20" : ""
                        }`}
                      />
                    </div>
                    {errors.customerName && (
                      <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold text-pizza-dark">
                      Telefon *
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pizza-gray" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="ex: 0740 123 456"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className={`pl-10 h-12 rounded-xl ${
                          errors.phone ? "border-red-500 focus:ring-red-500/20" : ""
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address" className="text-sm font-semibold text-pizza-dark">
                      Adresa de livrare *
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-pizza-gray" />
                      <Input
                        id="address"
                        type="text"
                        placeholder="ex: Strada 1 Mai nr. 15, Ap. 3, Dej"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className={`pl-10 h-12 rounded-xl ${
                          errors.address ? "border-red-500 focus:ring-red-500/20" : ""
                        }`}
                      />
                    </div>
                    {errors.address && (
                      <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="notes" className="text-sm font-semibold text-pizza-dark">
                      <FileText className="w-4 h-4 inline mr-1" />
                      Observații (opțional)
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="ex: Interfon 23, etaj 2, fără ceapă la pizza..."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="rounded-xl min-h-[80px] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-pizza-dark mb-4 flex items-center gap-2">
                  <Banknote className="w-5 h-5 text-pizza-red" />
                  Metoda de Plată
                </h2>
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border-2 border-green-200">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Banknote className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-pizza-dark">Cash la livrare</p>
                    <p className="text-sm text-pizza-gray">
                      Plătești în numerar curierului nostru
                    </p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 lg:sticky lg:top-24">
                <h2 className="text-xl font-bold text-pizza-dark mb-4 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-pizza-red" />
                  Sumar Comandă
                </h2>

                {/* Items */}
                <div className="space-y-3 mb-4 max-h-60 sm:max-h-80 overflow-y-auto pr-1 -mr-1">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex gap-3 p-2.5 sm:p-2 rounded-xl bg-gray-50"
                    >
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-sm font-semibold text-pizza-dark truncate">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            className="w-7 h-7 shrink-0 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors -mt-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-pizza-gray">
                          {item.price.toFixed(2)} Lei × {item.quantity}
                        </p>
                        <div className="flex items-center justify-between mt-1.5">
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity - 1)
                              }
                              className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-white border rounded-md text-xs hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity + 1)
                              }
                              className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-white border rounded-md text-xs hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-xs font-bold text-pizza-dark">
                            {(item.price * item.quantity).toFixed(2)} Lei
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                {/* Totals */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-pizza-gray">
                      Subtotal ({itemCount} produse)
                    </span>
                    <span className="font-semibold">{total.toFixed(2)} Lei</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-pizza-gray flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Transport
                    </span>
                    <span
                      className={`font-semibold ${
                        deliveryFee === 0 ? "text-green-600" : ""
                      }`}
                    >
                      {deliveryFee === 0
                        ? "GRATUIT"
                        : `${deliveryFee.toFixed(2)} Lei`}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-pizza-orange">
                      Mai adaugă {(50 - total).toFixed(2)} Lei pentru transport gratuit
                    </p>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-pizza-dark">Total</span>
                  <span className="text-2xl font-extrabold text-pizza-red">
                    {grandTotal.toFixed(2)} Lei
                  </span>
                </div>

                {/* Submit - hidden on mobile, shown in sticky bar */}
                <div className="hidden lg:block">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-pizza-red hover:bg-pizza-red-dark text-white rounded-xl h-14 text-base font-bold cta-button disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Se procesează...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Plasează Comanda
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-pizza-gray text-center mt-3">
                    Prin plasarea comenzii, confirmi datele introduse.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Sticky Submit Bar */}
          <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-pizza-dark">Total</span>
              <span className="text-lg font-extrabold text-pizza-red">
                {grandTotal.toFixed(2)} Lei
              </span>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-pizza-red hover:bg-pizza-red-dark text-white rounded-xl h-13 text-base font-bold cta-button disabled:opacity-70 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Se procesează...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Plasează Comanda
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
