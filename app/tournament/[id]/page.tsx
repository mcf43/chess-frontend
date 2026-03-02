"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Tournament {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  location: string;
  price: number;
  image?: string;
  registeredUsers: string[];
}

export default function TournamentDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch tournament detail
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tournament/${params.id}`)
      .then((res) => res.json())
      .then((data) => setTournament(data))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  }, [params.id]);

  // Register handler
  const handleRegister = async () => {
    setMessage("");

    // 1️⃣ Token шалгах
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    setRegistering(true);

    try {
      // 2️⃣ QR / төлбөрийн simulation
      const paymentSuccess = window.confirm(
        `Та ${tournament?.price}₮ төлбөр төлж тэмцээнд бүртгүүлэх үү?`,
      );

      if (!paymentSuccess) {
        setMessage("Төлбөр төлөлт цуцлагдлаа");
        setRegistering(false);
        return;
      }

      // 3️⃣ Register API call
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tournament/register/${tournament?._id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.msg || "Бүртгэл амжилтгүй боллоо");
      } else {
        setMessage(data.msg || "Амжилттай бүртгэгдлээ!");
        // Refresh tournament data
        const updated = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tournament/${params.id}`,
        ).then((r) => r.json());
        setTournament(updated);
      }
    } catch (err) {
      console.error(err);
      setMessage("Алдаа гарлаа");
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!tournament) return <div className="p-6">Tournament not found</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {tournament.image && (
        <img
          src={tournament.image}
          alt={tournament.title}
          className="w-full h-64 object-cover rounded mb-4"
        />
      )}
      <h1 className="text-3xl font-bold mb-2">{tournament.title}</h1>
      <p className="text-gray-700 mb-2">{tournament.description}</p>
      <p className="text-gray-500 mb-2">
        Огноо: {new Date(tournament.startDate).toLocaleDateString()}
      </p>
      <p className="text-gray-500 mb-2">Байршил: {tournament.location}</p>
      <p className="text-gray-500 mb-4">Үнэ: {tournament.price}₮</p>

      <button
        onClick={handleRegister}
        disabled={registering}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        {registering ? "Бүртгэж байна..." : "Бүртгүүлэх"}
      </button>

      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
