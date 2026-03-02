"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "antd";
import Link from "next/link";

export default function BannerSection() {
  const t = useTranslations("HomePage");
  const images = ["/banner1.jpg", "/banner2.jpg"];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="relative w-full min-h-[calc(80vh-74px)] pt-[100px] pb-[144px] bg-gradient-to-t from-slate-500/10 to-transparent">
      <div className="container mx-auto relative grid grid-cols-1 md:grid-cols-2 justify-center items-center h-full px-4 gap-20">
        {/* LEFT */}
        <div className="relative max-w-[512px]">
          <h1 className="text-3xl md:text-5xl font-semibold text-gray-700 mb-7">
            {t("title")}
          </h1>
          <p className="text-slate-500 leading-7 text-base">
            {t("description")}
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link href="/tournament" passHref>
              <Button type="primary">{t("more")}</Button>
            </Link>
          </div>
        </div>

        {/* RIGHT SWIPER */}
        <div className="relative ">
          <div
            className="swiper border-[6px] border-white bg-white w-full shadow-md relative z-10"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
            >
              {images.map((src, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={src}
                    alt={`slide-${index}`}
                    className="w-[705px] h-[440px] object-cover cursor-pointer"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Left Bottom SVG */}
          <svg
            className="absolute -bottom-10 -left-10 w-36 h-36"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="dots1"
                x="0"
                y="0"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1" cy="1" r="1" fill="#1d4ed8" />
              </pattern>
            </defs>
            <rect width="144" height="144" fill="url(#dots1)" />
          </svg>

          {/* Right Top SVG */}
          <svg
            className="absolute -top-10 right-35 w-36 h-36 rotate-45"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="dots2"
                x="0"
                y="0"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1" cy="1" r="1" fill="#4ADE80" />
              </pattern>
            </defs>
            <rect width="144" height="144" fill="url(#dots2)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
