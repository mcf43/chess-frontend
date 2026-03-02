"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Tag, Spin } from "antd";
import { toast } from "react-toastify";

interface MemberRequestType {
  _id: string;
  player_id: string;
  category_code: string;
  category_name?: string;
  status: string;
  requested_at: string;
  description?: string;
}

export default function AllMemberRequests() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [requests, setRequests] = useState<MemberRequestType[]>([]);
  const [loading, setLoading] = useState(false);

  // ================= FETCH =================
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/member-requests/all`, {
        withCredentials: true, // cookie-г дамжуулна
      });
      setRequests(res.data);
    } catch (err: any) {
      if (err.response?.status === 403) {
        toast.error("Access denied: Admin only");
      } else {
        toast.error(err.response?.data?.msg || "Failed to fetch requests");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // ================= TABLE COLUMNS =================
  const columns = [
    {
      title: "№",
      key: "index",
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: "Player ID",
      dataIndex: "player_id",
      key: "player_id",
      render: (id: string) => id.slice(-6), // сүүлийн 6 тэмдэгтээр харуулна
    },
    {
      title: "Category",
      dataIndex: "category_name",
      key: "category_name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (desc: string) => desc || "-",
    },
    {
      title: "Requested At",
      dataIndex: "requested_at",
      key: "requested_at",
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color = "default";
        if (status === "approved") color = "green";
        else if (status === "pending") color = "orange";
        else if (status === "rejected") color = "red";
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
  ];

  return (
    <div className="w-full p-6 bg-white rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">All Member Requests</h2>

      {loading ? (
        <div className="flex justify-center p-10">
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={requests}
          columns={columns}
          rowKey={(record) => record._id}
          pagination={{ pageSize: 10 }}
        />
      )}
    </div>
  );
}
