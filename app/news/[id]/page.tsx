"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { Button } from "antd";

interface NewsType {
  _id: string;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
  author: { firstname: string; lastname: string };
  isPublished: boolean;
}

export default function NewsDetailPage() {
  const [news, setNews] = useState<NewsType | null>(null);
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    fetchNews();
  }, [id]);

  const fetchNews = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/api/news/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getImageUrl = (image?: string) => {
    if (!image) return "/no-image.png";
    return image.startsWith("http") ? image : `${API_URL}${image}`;
  };

  if (!news) return <p className="p-6 text-center text-gray-500">Loading...</p>;

  return (
    <div className="container mx-auto min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-20">
      <div className="max-w-3xl mx-auto bg-white shadow-lg overflow-hidden">
        {/* Image */}
        <div className="relative w-full h-64 sm:h-80 md:h-96">
          <img
            src={getImageUrl(news.image)}
            alt={news.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
            {news.title}
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mb-6">
            {new Date(news.createdAt).toLocaleDateString()} |{" "}
          </p>

          <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-9 text-justify">
            {news.content}
          </div>

          <Button
            type="primary"
            onClick={() => router.push("/news")}
            style={{ marginTop: "2rem" }}
          >
            Буцах
          </Button>
        </div>
      </div>
    </div>
  );
}
