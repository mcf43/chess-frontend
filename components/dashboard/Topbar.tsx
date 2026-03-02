"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button, Dropdown } from "antd";
import {
  SettingOutlined,
  LogoutOutlined,
  GlobalOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";

interface Player {
  _id: string;
  firstname: string;
  lastname: string;
  image?: string;
}

interface TopbarProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
}

export default function Topbar({ collapsed, toggleCollapsed }: TopbarProps) {
  const router = useRouter();

  // 🔹 State дотороо
  const [player, setPlayer] = useState<Player | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [locale, setLocale] = useState<"en" | "mn">("en");

  // 🔹 Fetch user profile Topbar дотор
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user/me`,
          {
            withCredentials: true,
          },
        );
        const user = res.data.user;
        setPlayer(user || null);
        setIsLoggedIn(res.data.isLoggedIn);
        if (user?.image)
          setPreview(
            user.image.startsWith("http")
              ? user.image
              : `${process.env.NEXT_PUBLIC_API_URL}${user.image}`,
          );
      } catch {
        setPlayer(null);
        setIsLoggedIn(false);
      }
    };
    fetchProfile();
  }, []);

  // 🔹 Logout function
  const logout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`,
        {},
        { withCredentials: true },
      );
      setPlayer(null);
      setIsLoggedIn(false);
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (err) {
      console.error(err);
      toast.error("Logout failed");
    }
  };

  // 🔹 Locale switch
  const switchLocale = () => {
    const newLocale = locale === "en" ? "mn" : "en";
    setLocale(newLocale);
    Cookies.set("locale", newLocale, { expires: 365 });
  };

  return (
    <div className="bg-white px-4 md:px-6 py-4 flex justify-between items-center border-b border-gray-200">
      {/* Sidebar toggle */}
      <Button type="text" onClick={toggleCollapsed} className="md:hidden">
        {collapsed ? (
          <MenuUnfoldOutlined style={{ fontSize: 20 }} />
        ) : (
          <MenuFoldOutlined style={{ fontSize: 20 }} />
        )}
      </Button>

      {/* Center placeholder for collapsed sidebar */}
      {collapsed && <div className="flex-1" />}

      {/* Right section */}
      <div className="flex items-center gap-4 ml-auto pr-3">
        {/* Locale switch 
        <Button type="default" icon={<GlobalOutlined />} onClick={switchLocale}>
          {locale === "en" ? "MN" : "EN"}
        </Button>
*/}
        {/* User dropdown */}
        {
          player && isLoggedIn ? (
            <Dropdown
              menu={{
                items: [
                  {
                    key: "name",
                    label: (
                      <div className="w-full border-b border-gray-200 px-2 py-1 cursor-default flex items-center justify-between">
                        {player.lastname} {player.firstname}
                      </div>
                    ),
                    disabled: true,
                  },
                  {
                    key: "profile",
                    label: "Profile",
                    icon: <SettingOutlined />,
                    onClick: () => router.push(`/players/${player._id}?tab=4`),
                  },
                  {
                    key: "logout",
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
                className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="avatar"
                    className="w-15 h-15 rounded-full object-cover"
                  />
                ) : (
                  <Image
                    src="/default-avatar.png"
                    alt="avatar"
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                  />
                )}
              </a>
            </Dropdown>
          ) : null /* Dashboard-д login байгаа учраас Login button хэрэггүй */
        }
      </div>
    </div>
  );
}
