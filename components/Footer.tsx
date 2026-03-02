"use client";

import Link from "next/link";
import {
  FacebookOutlined,
  InstagramOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-6 grid md:grid-cols-3 gap-20">
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Танай Байгууллага
          </h2>
          <p className="text-sm leading-relaxed">
            Бид чанартай үйлчилгээ үзүүлж, хэрэглэгчдийн итгэлийг эрхэмлэдэг.
          </p>
        </div>

        {/* Contact */}
        <div className="col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">
            Холбоо барих
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <EnvironmentOutlined className="text-lg" />
              <span>
                Улаанбаатар хот, Чингисийн өргөн чөлөө, Олимпийн байр, №116 тоот
              </span>
            </div>

            <div className="flex items-center gap-3">
              <PhoneOutlined className="text-lg" />
              <span>+976 7711 1880</span>
            </div>

            <div className="flex items-center gap-3">
              <MailOutlined className="text-lg" />
              <span>info@mcf.mn</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center text-xs py-2">
        © {new Date().getFullYear()} Бүх эрх хуулиар хамгаалагдсан.
      </div>
    </footer>
  );
}
