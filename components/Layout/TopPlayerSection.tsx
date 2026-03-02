"use client";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Blitz from "@/components/svg/Blitz";
import Standart from "@/components/svg/Standart";
import Rapid from "@/components/svg/Rapid";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Player {
  _id: string;
  firstname: string;
  lastname: string;
  rank_standart?: number;
  rank_blitz?: number;
  rank_rapid?: number;
  image: string | null;
  rankPosition?: number;
}

type RankType = "rank_standart" | "rank_blitz" | "rank_rapid";

export default function TopPlayersCardSwiper() {
  const t = useTranslations("TopPlayers");
  const router = useRouter();
  const [players, setPlayers] = useState<Record<RankType, Player[]>>({
    rank_standart: [],
    rank_blitz: [],
    rank_rapid: [],
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await fetch(`${API_URL}/api/user/player/top`);
        const data = await res.json();
        setPlayers(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPlayers();
  }, []);

  const rankTypes: { key: RankType }[] = [
    { key: "rank_standart" },
    { key: "rank_blitz" },
    { key: "rank_rapid" },
  ];

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl text-gray-500 font-bold mb-6">{t("players")}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-20">
        {rankTypes.map((rankType) => (
          <div
            key={rankType.key}
            className="w-full h-full relative rounded-lg overflow-hidden bg-gray-300"
            data-aos="fade-left"
          >
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={10}
              slidesPerView={1}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
            >
              {players[rankType.key]?.map((player) => (
                <SwiperSlide key={player._id}>
                  <div
                    className="relative w-full h-[580px] overflow-hidden cursor-pointer transition-transform hover:scale-105"
                    onClick={() => router.push(`/players/${player._id}`)}
                  >
                    {/* Background зураг */}
                    <img
                      src={
                        player.image
                          ? `${API_URL}${player.image}`
                          : "/default-player.jpg"
                      }
                      alt={player.firstname}
                      className="w-full h-full object-cover"
                    />

                    {/* Доод overlay */}
                    <div className="absolute bottom-0 w-full backdrop-blur-md p-4 flex flex-col items-start gap-2">
                      {/* Rank position */}
                      <div className="text-white font-bold text-4xl ml-2">
                        #{player.rankPosition}
                      </div>

                      {/* Player name */}
                      <div className="text-white font-semibold text-xl ml-2">
                        {player.firstname} {player.lastname}
                      </div>

                      {/* Rank төрөл бүр */}
                      <div className="flex w-full justify-around gap-2 text-sm">
                        <div className="flex flex-col items-center text-white ">
                          <Standart className="w-6 h-6" />
                          <div className="font-bold">
                            {player.rank_standart}
                          </div>
                          <div className="text-[11px]">Standart</div>
                        </div>
                        <div className="flex flex-col items-center text-white ">
                          <Rapid className="w-6 h-6" />
                          <div className="font-bold">{player.rank_rapid}</div>
                          <div className="text-[11px]">Rapid</div>
                        </div>
                        <div className="flex flex-col items-center text-white ">
                          <Blitz className="w-6 h-6" />
                          <div className="font-bold">{player.rank_blitz}</div>
                          <div className="text-[11px]">Blitz</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))}
      </div>
    </div>
  );
}
