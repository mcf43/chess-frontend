"use client";
import { useTranslations } from "next-intl";

export default function PartnerSection() {
  const t = useTranslations("Partners");

  const partners = [
    {
      name: "Google",
      logo: "/svg/google.svg",
    },
    {
      name: "Nike",
      logo: "/svg/nike.svg",
    },
    {
      name: "Adidas",
      logo: "/svg/adidas.svg",
    },
    {
      name: "Puma",
      logo: "/svg/puma.svg",
    },
  ];

  return (
    <section className="container mx-auto py-10 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-500 text-center">
        {t("partners")}
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-10 items-center">
        {partners.map((partner, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow hover:scale-105 transition-transform cursor-pointer"
            data-aos="fade-up"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="w-24 h-24 object-contain mb-3"
            />
            <p className="text-gray-700 font-semibold text-center">
              {partner.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
