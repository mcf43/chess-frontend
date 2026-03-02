"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface NewsType {
  _id: string;
  title: string;
  image?: string;
  createdAt: string;
}

export default function HomeNewsGrid() {
  const [newsList, setNewsList] = useState<NewsType[]>([]);
  const router = useRouter();
  const t = useTranslations("NewsSection");
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/news`);
      setNewsList(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = async (id: string) => {
    try {
      // Алдаа гарч болохыг шалгах
      const res = await axios.get(`${API_URL}/api/news/${id}`);
      if (!res.data) {
        alert("Мэдээ олдсонгүй");
        return;
      }
      router.push(`/news/${id}`);
    } catch (err) {
      console.error(err);
      alert("Мэдээ олдсонгүй");
    }
  };

  const getImageUrl = (image?: string) => {
    if (!image) return "/no-image.png"; // fallback
    return image.startsWith("http") ? image : `${API_URL}${image}`;
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="container mx-auto py-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl text-gray-500 font-bold">{t("news")}</h2>
        <button
          className="bg-blue-50 px-4 py-2 rounded-full text-gray-500 hover:bg-blue-100 cursor-pointer text-sm"
          onClick={() => router.push("/news")}
        >
          {t("view")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-5">
        {/* Grid 1 */}
        {newsList[0] && (
          <div
            className="relative cursor-pointer rounded-lg shadow-sm h-[460px] overflow-hidden"
            onClick={() => handleClick(newsList[0]._id)}
            data-aos="fade-up"
          >
            <img
              src={getImageUrl(newsList[0].image)}
              alt={newsList[0].title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/32 backdrop-blur-xs p-3 text-white">
              <p className="text-sm">
                {new Date(newsList[0].createdAt).toLocaleDateString()}
              </p>
              <h3 className="font-bold text-lg truncate">
                {newsList[0].title}
              </h3>
            </div>
          </div>
        )}

        {/* Grid 2 */}
        <div className="flex flex-col gap-4 h-[460px]">
          {newsList.slice(1, 4).map((n) => (
            <div
              key={n._id}
              className="flex bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden cursor-pointer flex-1"
              onClick={() => handleClick(n._id)}
              data-aos="fade-up"
            >
              <img
                src={getImageUrl(n.image)}
                alt={n.title}
                className="flex-none w-32 h-32 object-cover p-2 transition-transform duration-300 hover:scale-105"
              />
              <div className="flex flex-col justify-center p-2">
                <h4 className="font-semibold text-sm text-gray-700 line-clamp-3">
                  {n.title}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Grid 3 */}
        <div className="flex flex-col gap-4 h-[460px]">
          {newsList.slice(4, 7).map((n) => (
            <div
              key={n._id}
              className="flex bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden cursor-pointer flex-1"
              onClick={() => handleClick(n._id)}
              data-aos="fade-up"
            >
              <img
                src={getImageUrl(n.image)}
                alt={n.title}
                className="flex-none w-32 h-32 object-cover p-2 transition-transform duration-300 hover:scale-105"
              />
              <div className="flex flex-col justify-center p-2">
                <h4 className="font-semibold text-sm text-gray-700 line-clamp-3">
                  {n.title}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
