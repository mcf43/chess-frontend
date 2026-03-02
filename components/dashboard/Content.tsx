"use client";

import Users from "@/components/dashboard/menu/User";
import News from "@/components/dashboard/menu/News";
import Settings from "@/components/dashboard/menu/Settings";
import Tournament from "@/components/dashboard/menu/Tournament";
import MemberRequest from "@/components/dashboard/menu/MemberRequest";

interface ContentProps {
  activeMenu: string;
}

export default function Content({ activeMenu }: ContentProps) {
  let content;

  switch (activeMenu) {
    case "users_all":
      content = <Users />;
      break;
    case "news_all":
      content = <News />;
      break;
    case "settings":
      content = <Settings />;
      break;
    case "tournament":
      content = <Tournament />;
      break;
    case "memberRequest":
      content = <MemberRequest />;
      break;
    default:
      content = <div className="text-gray-500">Select menu</div>;
  }

  return <div className="flex-1 p-6 bg-gray-100 overflow-auto">{content}</div>;
}
