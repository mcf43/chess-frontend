"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface NewsType {
  _id: string;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
  author: { firstname: string; lastname: string };
  isPublished: boolean;
}

export default function NewsListPage() {
  const [newsList, setNewsList] = useState<NewsType[]>([]);
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/api/news`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewsList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClick = (id: string) => {
    router.push(`/news/${id}`);
  };

  const getImageUrl = (image?: string) => {
    if (!image) return "/no-image.png"; // public folder fallback
    return image.startsWith("http") ? image : `${API_URL}${image}`;
  };

  return (
    <div className="container mx-auto py-6 mt-10">
      <div className="px-[200px]">
        <h1 className="text-gray-700 text-2xl font-bold mb-6">Бүх мэдээ</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.map((n) => (
            <div
              key={n._id}
              className="cursor-pointer bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-shadow"
              onClick={() => handleClick(n._id)}
            >
              {/* Image */}
              <div className="w-full h-40 overflow-hidden relative">
                <img
                  src={getImageUrl(n.image)} // ✅ энд image дамжуулсан
                  alt={n.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col gap-1">
                <h2 className="font-semibold text-lg line-clamp-2">
                  {n.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {new Date(n.createdAt).toLocaleDateString()} |{" "}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
