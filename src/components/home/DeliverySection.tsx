"use client";

import { Truck, Clock, MapPin, Banknote, Phone } from "lucide-react";

const deliveryInfo = [
  {
    icon: Clock,
    title: "Timp de Livrare",
    description: "40–90 minute în funcție de zonă",
  },
  {
    icon: Truck,
    title: "Transport Gratuit",
    description: "La comenzi mai mari de 50 Lei",
  },
  {
    icon: Banknote,
    title: "Plată Numerar",
    description: "Plătești cash la livrare",
  },
  {
    icon: MapPin,
    title: "Zonă de Livrare",
    description: "Acoperim tot orașul Dej",
  },
];

export default function DeliverySection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-pizza-dark to-pizza-dark/95 rounded-3xl overflow-hidden">
          <div className="p-8 md:p-12 lg:p-16">
            {/* Header */}
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                Informații <span className="text-pizza-orange">Livrare</span>
              </h2>
              <p className="text-white/60 text-base max-w-lg mx-auto">
                Comandă simplu, primești rapid. Livrăm în tot Dej
                direct la ușa ta.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deliveryInfo.map((info) => (
                <div
                  key={info.title}
                  className="text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-14 h-14 bg-pizza-red/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-7 h-7 text-pizza-orange" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">
                    {info.title}
                  </h3>
                  <p className="text-white/60 text-sm">{info.description}</p>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-10 text-center">
              <p className="text-white/60 text-sm mb-3">
                Ai întrebări? Sună-ne cu încredere!
              </p>
              <a
                href="tel:0740123456"
                className="inline-flex items-center gap-2 bg-pizza-red hover:bg-pizza-red-dark text-white px-6 py-3 rounded-xl font-bold transition-all"
              >
                <Phone className="w-5 h-5" />
                0740 123 456
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
