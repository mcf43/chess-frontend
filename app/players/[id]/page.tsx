"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Empty } from "antd";

import TabOne from "@/components/UserProfile/Tab1item";
import TabTwo from "@/components/UserProfile/Tab2item";
import TabThree from "@/components/UserProfile/Tab3item";
import TabFour from "@/components/UserProfile/Tab4item";
import TabFive from "@/components/UserProfile/Tab5item";

interface Player {
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  rank_standart?: string;
  rank_blitz?: string;
  rank_rapid?: string;
  fide_id?: string;
  fide_title?: string;
  pro_user?: string;
  image?: string;
  gender?: string;
  birthday?: string;
}

export default function PlayerPage() {
  const t = useTranslations("Players");
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  // playerId нь заавал string байх ёстой
  if (!id) {
    router.push("/players");
    return null;
  }

  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const tabQuery = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<number>(
    tabQuery ? parseInt(tabQuery) : 0,
  );
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/me`, {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.isLoggedIn) {
          setIsLoggedIn(true);
          setCurrentUserId(res.data.user._id);
        } else {
          setIsLoggedIn(false);
          setCurrentUserId(null);
        }
      })
      .catch(() => {
        setIsLoggedIn(false);
        setCurrentUserId(null);
      });
  }, []);
  useEffect(() => {
    setLoading(true);
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/${id}`)
      .then((res) => {
        setPlayer(res.data);
        if (res.data.image)
          setPreview(`${process.env.NEXT_PUBLIC_API_URL}${res.data.image}`);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch player info");
        router.push("/players");
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Мэдээлэл ачаалж байна...</p>
      </div>
    );

  if (!player) return <p className="p-6">Player not found</p>;

  return (
    <div className="container mx-auto flex flex-col items-start mt-10">
      <div className="text-3xl text-gray-700 font-bold mb-6">
        {player.firstname} {player.lastname}
      </div>

      <div className="grid grid-cols-4 gap-4 w-full">
        {/* Profile Card */}
        <div className="bg-white flex flex-col items-center shadow rounded-lg p-4 relative">
          <div className="w-full h-[360px] overflow-hidden bg-gray-200 flex items-center justify-center mb-4 relative">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </div>

          <div className="flex border-b-1 border-gray-200 w-full text-gray-700 justify-center gap-10">
            {player.rank_standart && (
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="/svg/logo_std.svg"
                  alt="std"
                  width={30}
                  height={30}
                />
                <div className="font-bold mb-0">{player.rank_standart}</div>
                <div className="text-[11px] mt-0">Standart</div>
              </div>
            )}
            {player.rank_rapid && (
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="/svg/logo_rpd.svg"
                  alt="std"
                  width={30}
                  height={30}
                />
                <div className="font-bold mb-0">{player.rank_rapid}</div>
                <div className="text-[11px] mt-0">Rapid</div>
              </div>
            )}
            {player.rank_blitz && (
              <div className="flex flex-col items-center gap-1 mb-2">
                <Image
                  src="/svg/logo_blitz.svg"
                  alt="std"
                  width={18}
                  height={18}
                />
                <div className="font-bold mb-0">{player.rank_blitz}</div>
                <div className="text-[11px] mt-0">Blitz</div>
              </div>
            )}
          </div>

          {/* Player info */}
          <div className="mt-4 text-left w-full space-y-1 text-gray-700 ">
            {player.fide_id && (
              <p>
                <strong className="mr-5">FIDE ID:</strong> {player.fide_id}
              </p>
            )}
            {player.birthday && (
              <p>
                <strong className="mr-5">{t("birthday")}:</strong>{" "}
                {new Date(player.birthday).getFullYear()}
              </p>
            )}
            {player.gender && (
              <p>
                <strong className="mr-5">{t("gender")}:</strong> {player.gender}
              </p>
            )}
            {player.fide_title && (
              <p>
                <strong className="mr-5">FIDE title:</strong>{" "}
                {player.fide_title}
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white w-full shadow rounded-lg p-4 col-span-3">
          <div className="flex mb-4 max-w-lg gap-2">
            {["Мэдээлэл", "Тооцоолол", "Үзүүлэлт"].map((tab, idx) => (
              <div
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex-1 text-center py-2 max-w-lg rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === idx
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {tab}
              </div>
            ))}

            {isLoggedIn &&
              currentUserId === id &&
              [t("membership"), t("profile")].map((tab, idx) => (
                <div
                  key={idx + 3}
                  onClick={() => setActiveTab(idx + 3)}
                  className={`flex-1 text-center py-2 px-2 rounded-lg font-medium transition-colors cursor-pointer ${
                    activeTab === idx + 3
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {tab}
                </div>
              ))}
          </div>

          {/* Conditional render for each tab */}
          <div className="w-full p-4 min-h-[100px]">
            {activeTab === 0 && <TabOne />}
            {activeTab === 1 && <TabTwo />}
            {activeTab === 2 && <TabThree />}
            {activeTab === 3 && currentUserId === id && (
              <TabFour
                playerId={id}
                isLoggedIn={isLoggedIn}
                gender={player.gender || ""}
                birthday={player.birthday || ""}
                fideId={player.fide_id || ""}
                image={preview || ""}
              />
            )}

            {activeTab === 4 && currentUserId === id && player && (
              <TabFive
                playerId={id}
                isLoggedIn={isLoggedIn}
                gender={player.gender || ""}
                image={preview || ""}
                firstname={player.firstname}
                lastname={player.lastname}
                email={player.email}
                phone={player.phone || ""}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
