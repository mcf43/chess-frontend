"use client";

import React from "react";
import Image from "next/image";
import { Menu, Button } from "antd";
import type { MenuProps } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  FileTextOutlined,
  SettingOutlined,
  TrophyOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";

interface SidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({
  activeMenu,
  setActiveMenu,
  collapsed,
  setCollapsed,
}: SidebarProps) {
  const menuItems: MenuProps["items"] = [
    {
      key: "users_all",
      icon: <UserOutlined style={{ fontSize: "24px" }} />,
      label: <span className="text-base">Хэрэглэгч</span>,
    },
    {
      key: "news_all",
      icon: <FileTextOutlined style={{ fontSize: "24px" }} />,
      label: <span className="text-base">Мэдээ</span>,
    },
    {
      key: "tournament",
      icon: <TrophyOutlined style={{ fontSize: "24px" }} />,
      label: <span className="text-base">Тэмцээн</span>,
    },
    {
      key: "memberRequest",
      icon: <UserSwitchOutlined style={{ fontSize: "24px" }} />,
      label: <span className="text-base">Гишүүнчлэл</span>,
    },
    {
      key: "settings",
      icon: <SettingOutlined style={{ fontSize: "24px" }} />,
      label: <span className="text-base">Тохиргоо</span>,
    },
  ];

  return (
    <div className="flex flex-col bg-white pl-3 pr-10 border-r border-gray-200 min-h-screen ">
      <div className="py-4 px-1 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-icon.svg"
            alt="Logo"
            width={40}
            height={20}
            className="object-contain"
            priority
          />
          {!collapsed && <div className="font-bold text-2xl">Admin</div>}
        </div>
      </div>
      <div className="mt-5">
        <Menu
          mode="inline"
          inlineCollapsed={collapsed}
          selectedKeys={[activeMenu]}
          onClick={(e) => setActiveMenu(e.key)}
          items={menuItems}
          className="border-none"
        />
      </div>
    </div>
  );
}
