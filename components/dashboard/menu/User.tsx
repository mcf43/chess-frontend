"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Tag, Input, Select } from "antd";
import type { ColumnsType } from "antd/es/table";
import { SearchOutlined } from "@ant-design/icons";

interface User {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  rank_standart?: string;
  rank_rapid?: string;
  rank_blitz?: string;
  birthday?: string;
  gender?: string;
  pro_user: boolean;
  referee: boolean;
  role: string;
  createdAt: string;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<keyof User | null>(null);
  const [editingValue, setEditingValue] = useState<any>("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/all", {
        withCredentials: true,
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveEdit = async (id: string) => {
    if (!editingField) return;

    // 🔹 Сервер рүү request илгээх
    try {
      const body: any = { [editingField]: editingValue };
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/${id}`,
        body,
        {
          withCredentials: true,
        },
      );
      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, [editingField]: editingValue } : u,
        ),
      );
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.msg || "Server error");
    } finally {
      setEditingKey(null);
      setEditingField(null);
      setEditingValue("");
    }
  };
  const filteredUsers = users.filter(
    (user) =>
      user.firstname.toLowerCase().includes(searchText.toLowerCase()) ||
      user.lastname.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase()) ||
      (user.phone?.toLowerCase().includes(searchText.toLowerCase()) ?? false),
  );

  const renderCell = (text: any, record: User, field: keyof User) => {
    // ✅ Boolean fields select
    if (field === "pro_user" || field === "referee") {
      return editingKey === record._id && editingField === field ? (
        <Select
          value={editingValue}
          onChange={(val) => setEditingValue(val)}
          onBlur={() => saveEdit(record._id)}
          options={[
            { label: "Yes", value: true },
            { label: "No", value: false },
          ]}
          style={{ width: "100%" }}
          autoFocus
        />
      ) : (
        <div
          onDoubleClick={() => {
            setEditingKey(record._id);
            setEditingField(field);
            setEditingValue(text);
          }}
        >
          {text ? "Yes" : "No"}
        </div>
      );
    }

    // ✅ Role select
    if (field === "role") {
      return editingKey === record._id && editingField === field ? (
        <Select
          value={editingValue}
          onChange={(val) => setEditingValue(val)}
          onBlur={() => saveEdit(record._id)}
          options={[
            { label: "Admin", value: "admin" },
            { label: "User", value: "user" },
          ]}
          style={{ width: "100%" }}
          autoFocus
        />
      ) : (
        <div
          onDoubleClick={() => {
            setEditingKey(record._id);
            setEditingField(field);
            setEditingValue(text);
          }}
        >
          <Tag color={text === "admin" ? "purple" : "cyan"}>{text}</Tag>
        </div>
      );
    }

    // ✅ Date field
    if (field === "birthday" || field === "createdAt") {
      return editingKey === record._id && editingField === field ? (
        <Input
          type="date"
          value={
            editingValue
              ? new Date(editingValue).toISOString().substring(0, 10)
              : ""
          }
          onChange={(e) => setEditingValue(e.target.value)}
          onBlur={() => saveEdit(record._id)}
          onPressEnter={() => saveEdit(record._id)}
          autoFocus
        />
      ) : (
        <div
          onDoubleClick={() => {
            setEditingKey(record._id);
            setEditingField(field);
            setEditingValue(text);
          }}
        >
          {text ? new Date(text).toLocaleDateString() : "-"}
        </div>
      );
    }

    // ✅ Default text input
    return editingKey === record._id && editingField === field ? (
      <Input
        value={editingValue}
        onChange={(e) => setEditingValue(e.target.value)}
        onBlur={() => saveEdit(record._id)}
        onPressEnter={() => saveEdit(record._id)}
        autoFocus
      />
    ) : (
      <div
        onDoubleClick={() => {
          setEditingKey(record._id);
          setEditingField(field);
          setEditingValue(text ?? "");
        }}
      >
        {text ?? "-"}
      </div>
    );
  };

  const columns: ColumnsType<User> = [
    {
      title: "№",
      key: "index",
      render: (_text, _record, index) => index + 1,
      width: 60,
    },
    {
      title: "First Name",
      dataIndex: "firstname",
      key: "firstname",
      render: (text, record) => renderCell(text, record, "firstname"),
    },
    {
      title: "Last Name",
      dataIndex: "lastname",
      key: "lastname",
      render: (text, record) => renderCell(text, record, "lastname"),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text, record) => renderCell(text, record, "email"),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (text, record) => renderCell(text, record, "phone"),
    },
    {
      title: "Rank Standard",
      dataIndex: "rank_standart",
      key: "rank_standart",
      render: (text, record) => renderCell(text, record, "rank_standart"),
    },
    {
      title: "Rank Rapid",
      dataIndex: "rank_rapid",
      key: "rank_rapid",
      render: (text, record) => renderCell(text, record, "rank_rapid"),
    },
    {
      title: "Rank Blitz",
      dataIndex: "rank_blitz",
      key: "rank_blitz",
      render: (text, record) => renderCell(text, record, "rank_blitz"),
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
      render: (text, record) => renderCell(text, record, "gender"),
    },
    {
      title: "Pro User",
      dataIndex: "pro_user",
      key: "pro_user",
      render: (text, record) => renderCell(text, record, "pro_user"),
    },
    {
      title: "Referee",
      dataIndex: "referee",
      key: "referee",
      render: (text, record) => renderCell(text, record, "referee"),
    },
    {
      title: "Birthday",
      dataIndex: "birthday",
      key: "birthday",
      render: (text, record) => renderCell(text, record, "birthday"),
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (text, record) => renderCell(text, record, "role"),
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text, record) => renderCell(text, record, "createdAt"),
    },
  ];

  return (
    <div className="w-full p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-lg font-semibold mb-4">All Users</h1>
      <div className="pb-3 max-w-xs">
        <Input
          placeholder="Search by first name, last name, email or phone"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="mb-4"
          prefix={<SearchOutlined />}
        />
      </div>
      <Table
        columns={columns}
        dataSource={filteredUsers}
        rowKey={(record) => record._id}
        loading={loading}
        pagination={{ pageSize: 10 }}
        bordered
        rowClassName={(record, index) =>
          `${index % 2 === 0 ? "bg-white" : "bg-gray-200"}`
        }
      />
    </div>
  );
}
