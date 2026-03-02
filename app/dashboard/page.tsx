"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";

import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import Content from "@/components/dashboard/Content";

export default function DashboardPage() {
  const router = useRouter();
  const { id } = useParams();
  const [activeMenu, setActiveMenu] = useState("users_all");
  const [loading, setLoading] = useState(true);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user/me`,
          { withCredentials: true },
        );

        const { isLoggedIn, user } = res.data;

        if (!isLoggedIn || !user || user.role !== "admin") {
          toast.error("You are not authorized");
          router.push(`/`);
          return;
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
        toast.error("Authorization failed");
        router.push(`/`);
      }
    };

    checkAdmin();
  }, [id, router]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );

  return (
    <div className="bg-gray-200 min-h-screen flex">
      {/* Sidebar */}
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Topbar
          collapsed={sidebarCollapsed}
          toggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <div className="flex-1 bg-gray-100">
          <Content activeMenu={activeMenu} />
        </div>
      </div>
    </div>
  );
}
