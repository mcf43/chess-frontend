"use client";

import { useTranslations } from "next-intl";
import { setLocale } from "@/i18n/set-locale";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { Dropdown, Menu, Button, Flex } from "antd";
import {
  SettingOutlined,
  LogoutOutlined,
  GlobalOutlined,
  UserOutlined,
} from "@ant-design/icons";

interface Player {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  rank?: string;
  fide_id?: string;
  fide_title?: string;
  pro_user?: string;
  image?: string;
}

interface HeaderProps {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

interface MenuItemType {
  label: string;
  href?: string;
  submenu?: { label: string; href: string }[];
}

export default function Header({ isLoggedIn, setIsLoggedIn }: HeaderProps) {
  const t = useTranslations("Header");
  const router = useRouter();

  const [locale, setLocaleState] = useState<"en" | "mn">("en");
  const [player, setPlayer] = useState<Player | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch user profile only if logged in
  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/me`,
        {
          withCredentials: true,
        },
      );

      const user = res.data.user || null;
      setPlayer(user); // user state update
      setIsLoggedIn(res.data.isLoggedIn); // isLoggedIn state update

      if (user?.image)
        setPreview(
          user.image.startsWith("http")
            ? user.image
            : `${process.env.NEXT_PUBLIC_API_URL}${user.image}`,
        );
    } catch {
      setPlayer(null);
      setIsLoggedIn(false); // token дууссан эсвэл алдаа гарвал
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();

    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoggedIn]);

  // 🔹 Cookie-аас locale авах
  useEffect(() => {
    const cookieLocale = Cookies.get("locale") as "en" | "mn" | undefined;
    if (cookieLocale) setLocaleState(cookieLocale);
  }, []);

  const switchLocale = async () => {
    const newLocale = locale === "en" ? "mn" : "en";
    Cookies.set("locale", newLocale, { expires: 365 });
    setLocaleState(newLocale);
    await setLocale(newLocale);
  };

  const logout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`,
        {},
        { withCredentials: true },
      );
      setPlayer(null);
      setIsLoggedIn(false); // ← ConditionalLayout state-г update
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed");
    }
  };

  const menuItems: MenuItemType[] = [
    { label: t("news"), href: "/news" },
    { label: t("ratings"), href: "/players" },
    {
      label: t("mcf"),
      submenu: [
        { label: t("about"), href: "/about" },
        { label: t("rules"), href: "/rules" },
        { label: t("report"), href: "/report" },
      ],
    },
    { label: t("tournament"), href: "/tournament" },
    { label: t("organizations"), href: "/partners" },
  ];

  const items = menuItems.map((item) => {
    if (item.submenu) {
      return {
        label: item.label,
        key: item.label,
        children: item.submenu.map((sub) => ({
          label: <Link href={sub.href}>{sub.label}</Link>,
          key: sub.href,
        })),
      };
    }
    return {
      label: <Link href={item.href || "#"}>{item.label}</Link>,
      key: item.href || item.label,
    };
  });

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-2">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center cursor-pointer">
            <Image src="/logo-2.png" alt="Logo" width={180} height={80} />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="gap-8 font-medium w-[450px] text-gray-700">
          <Menu
            mode="horizontal"
            items={items}
            className="bg-transparent border-none"
          />
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-4 text-sm text-gray-700 font-medium">
          <Flex wrap gap="medium">
            <Button
              type="default"
              icon={<GlobalOutlined />}
              size="medium"
              onClick={switchLocale}
            >
              {locale === "en" ? "MN" : "EN"}
            </Button>
          </Flex>

          {/* User Dropdown or Login */}
          {player && isLoggedIn ? (
            <Dropdown
              menu={{
                items: [
                  {
                    key: "1",
                    label: (
                      <div className="w-full border-b border-gray-200 px-2 py-1 cursor-default flex items-center justify-between">
                        {player.lastname} {player.firstname}
                      </div>
                    ),
                    disabled: true,
                  },
                  {
                    key: "2",
                    label: "Profile",
                    icon: <SettingOutlined />,
                    onClick: () => router.push(`/players/${player._id}?tab=4`),
                  },
                  {
                    key: "3",
                    label: "Logout",
                    icon: <LogoutOutlined />,
                    onClick: logout,
                  },
                ],
              }}
              placement="bottomRight"
            >
              <a
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-1 cursor-pointer hover:text-blue-600"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-300">
                    <UserOutlined style={{ fontSize: 16 }} />
                  </div>
                )}
              </a>
            </Dropdown>
          ) : (
            <Flex gap="medium" wrap>
              <Button
                type="primary"
                size="medium"
                onClick={() => router.push("/login")}
              >
                {t("login")}
              </Button>
            </Flex>
          )}
        </div>
      </div>
    </header>
  );
}
