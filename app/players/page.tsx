"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Table, Menu, Spin } from "antd";
import type { ColumnsType } from "antd/es/table";

interface Player {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
  rank_standart?: number;
  rank_blitz?: number;
  rank_rapid?: number;
  birthday?: string; // ISO date string
}

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState<"standart" | "blitz" | "rapid">("standart");
  const router = useRouter();

  const fetchPlayers = async (rankType: "standart" | "blitz" | "rapid") => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/player?type=${rankType}`,
      );
      setPlayers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch players");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers(type);
  }, [type]);

  const columns: ColumnsType<Player> = [
    {
      title: "#",
      key: "index",
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: "Name",
      key: "name",
      width: 400,
      render: (_, record) => `${record.firstname} ${record.lastname}`,
      sorter: (a, b) => {
        const nameA = `${a.firstname} ${a.lastname}`.toLowerCase();
        const nameB = `${b.firstname} ${b.lastname}`.toLowerCase();
        return nameA.localeCompare(nameB);
      },
    },
    {
      title: "Rating",
      key: "rank",
      render: (_, record) => {
        if (type === "standart") return record.rank_standart ?? "-";
        if (type === "blitz") return record.rank_blitz ?? "-";
        return record.rank_rapid ?? "-";
      },
      sorter: (a, b) => {
        const aRank =
          type === "standart"
            ? Number(a.rank_standart) || 0
            : type === "blitz"
              ? Number(a.rank_blitz) || 0
              : Number(a.rank_rapid) || 0;
        const bRank =
          type === "standart"
            ? Number(b.rank_standart) || 0
            : type === "blitz"
              ? Number(b.rank_blitz) || 0
              : Number(b.rank_rapid) || 0;
        return aRank - bRank;
      },
      width: 100,
    },
    {
      title: "B-Year",
      key: "birthYear",
      render: (_, record) => {
        if (!record.birthday) return "-";
        return new Date(record.birthday).getFullYear();
      },
      sorter: (a, b) => {
        const aYear = a.birthday ? new Date(a.birthday).getFullYear() : 0;
        const bYear = b.birthday ? new Date(b.birthday).getFullYear() : 0;
        return aYear - bYear;
      },
      width: 100,
    },
  ];

  if (loading)
    return (
      <div className="flex justify-center items-center p-6">
        <Spin size="large" />
      </div>
    );

  if (players.length === 0)
    return <p className="p-6 text-center">No players found.</p>;

  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-6 gap-4">
        {/* Left Menu */}
        <div className="col-span-2 bg-gray-100 p-4 rounded-lg">
          <Menu
            mode="vertical"
            selectedKeys={[type]}
            onClick={(e) => setType(e.key as "standart" | "blitz" | "rapid")}
            items={[
              { key: "standart", label: "Standart" },
              { key: "blitz", label: "Blitz" },
              { key: "rapid", label: "Rapid" },
            ]}
          />
        </div>

        {/* Right Table */}
        <div className="col-span-4 bg-white rounded-lg p-4 shadow">
          <h1 className="text-2xl font-bold mb-4 text-gray-700">
            Топ тоглогчид ({type})
          </h1>
          <Table
            columns={columns}
            dataSource={players}
            rowKey="_id"
            onRow={(record) => ({
              onClick: () => router.push(`/players/${record._id}`),
            })}
            pagination={{ pageSize: 10 }}
          />
        </div>
      </div>
    </div>
  );
}
