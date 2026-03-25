import Link from "next/link";
import { ArrowLeft, Pizza } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="min-h-screen bg-pizza-cream flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-pizza-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Pizza className="w-12 h-12 text-pizza-red" />
        </div>
        <h1 className="text-3xl font-extrabold text-pizza-dark mb-3">
          Produs negăsit
        </h1>
        <p className="text-pizza-gray text-base mb-8">
          Ne pare rău, dar produsul pe care îl cauți nu există sau a fost eliminat din meniu.
        </p>
        <Link
          href="/meniu"
          className="inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-6 py-3.5 rounded-xl font-bold transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Înapoi la meniu
        </Link>
      </div>
    </div>
  );
}
