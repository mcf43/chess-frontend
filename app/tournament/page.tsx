"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface Tournament {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  location: string;
  price: number;
  image?: string;
}

export default function TournamentListPage() {
  const t = useTranslations("Tournament");
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tournament`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setTournaments(data))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="container mx-auto mt-10">
      <h1 className="text-2xl font-semibold text-gray-700 mb-8">
        {t("tournaments")}
      </h1>
      <div className="grid md:grid-cols-6 gap-4 mb-10">
        <input
          type="date"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
        <input
          type="date"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
        <select className="border border-slate-300 rounded-lg px-3 py-2">
          <option>All Event Types</option>
        </select>
        <select className="border border-slate-300 rounded-lg px-3 py-2">
          <option>All Time Controls</option>
        </select>
        <select className="border border-slate-300 rounded-lg px-3 py-2">
          <option>All Countries</option>
        </select>
        <button className="bg-indigo-700 text-white rounded-lg px-4 py-2 hover:bg-indigo-600">
          SEARCH
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {tournaments.map((t) => (
          <Link
            key={t._id}
            href={`/tournament/${t._id}`}
            className="relative bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition"
          >
            {/*t.image && (
              <img
                src={t.image}
                alt={t.title}
                className="w-full h-40 object-cover rounded mb-4"
              />
            )*/}
            <h2 className="text-xl font-semibold">{t.title}</h2>
            <p className="text-gray-600">{t.description.substring(0, 80)}...</p>
            <p className="mt-2 text-sm text-gray-500">
              {new Date(t.startDate).toLocaleDateString()} | {t.location}
            </p>
            <p className="mt-1 text-sm font-medium">Үнэ: {t.price}₮</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
