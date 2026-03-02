"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Table,
  Button,
  Modal,
  Input,
  Upload,
  Form,
  DatePicker,
  InputNumber,
  Select,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { Option } = Select;

interface UserType {
  _id: string;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
}

interface TournamentType {
  _id: string;
  title: string;
  description: string;
  startDate: string;
  location: string;
  price: number;
  image?: string;
  age_category?: string;
  author?: UserType;
  registeredUsers?: UserType[];
}

export default function AdminTournament() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [tournaments, setTournaments] = useState<TournamentType[]>([]);
  const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState<File | null>(null);

  // ================= FETCH =================
  const fetchTournaments = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/tournament`, {
        withCredentials: true, // ← cookie-ийг автоматаар илгээх
      });
      setTournaments(res.data);
    } catch {
      toast.error("Failed to fetch tournaments");
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  // ================= CREATE =================
  const handleCreate = async (values: any) => {
    try {
      setLoading(true);
      let imagePath = "";

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);
        const uploadRes = await axios.post(`${API_URL}/api/upload`, formData, {
          withCredentials: true, // cookie ашиглана
        });
        imagePath = uploadRes.data.imageUrl;
      }

      await axios.post(
        `${API_URL}/api/tournament`,
        { ...values, price: Number(values.price), image: imagePath },
        {
          withCredentials: true, // cookie ашиглана
        },
      );

      toast.success("Tournament created");
      setOpenCreate(false);
      form.resetFields();
      setImageFile(null);
      fetchTournaments();
    } catch (err: any) {
      toast.error(err.response?.data?.msg || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= COLUMNS =================
  const columns = [
    {
      title: "№",
      dataIndex: "_id",
      key: "_id",
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Location", dataIndex: "location", key: "location" },
    {
      title: "Date",
      dataIndex: "startDate",
      key: "startDate",
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `${price}₮`,
    },
    {
      title: "Age",
      dataIndex: "age_category",
      key: "age_category",
      render: (age?: string) => age || "-",
    },
    {
      title: "Registrations",
      key: "registrations",
      render: (_: any, record: TournamentType) => (
        <Button
          type="primary"
          size="small"
          onClick={() =>
            setExpandedRowKeys((prev) =>
              prev.includes(record._id)
                ? prev.filter((id) => id !== record._id)
                : [...prev, record._id],
            )
          }
        >
          + {record.registeredUsers?.length || 0}
        </Button>
      ),
    },
  ];

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow">
      <h1 className="text-lg font-semibold mb-5">All Tournaments</h1>

      <Button
        type="primary"
        className="mb-4"
        onClick={() => setOpenCreate(true)}
      >
        + Add Tournament
      </Button>

      <Table
        dataSource={tournaments}
        columns={columns}
        rowKey={(record) => record._id}
        expandable={{
          expandedRowKeys,
          onExpand: (expanded, record) =>
            setExpandedRowKeys(expanded ? [record._id] : []),
          expandedRowRender: (record: TournamentType) =>
            record.registeredUsers && record.registeredUsers.length > 0 ? (
              <Table
                dataSource={record.registeredUsers}
                pagination={false}
                rowKey={(user) => user._id}
                columns={[
                  {
                    title: "№",
                    key: "index",
                    render: (_: any, __: any, index: number) => index + 1,
                  },
                  {
                    title: "Овог Нэр",
                    dataIndex: "lastname",
                    key: "name",
                    render: (_: any, u: UserType) =>
                      `${u.lastname} ${u.firstname}`,
                  },
                  { title: "Утас", dataIndex: "phone", key: "phone" },
                  { title: "Email", dataIndex: "email", key: "email" },
                ]}
              />
            ) : (
              <p className="text-gray-500 m-0">No registrations yet</p>
            ),
        }}
      />

      <Modal
        title="Create Tournament"
        open={openCreate}
        onCancel={() => setOpenCreate(false)}
        footer={null}
      >
        <Form layout="vertical" form={form} onFinish={handleCreate}>
          <Form.Item label="Title" name="title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Start Date"
            name="startDate"
            rules={[{ required: true }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>

          <Form.Item
            label="Location"
            name="location"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Price" name="price" rules={[{ required: true }]}>
            <InputNumber className="w-full" min={0} />
          </Form.Item>

          <Form.Item label="Age Category" name="age_category">
            <Select placeholder="Select age category">
              <Option value="U12">U12</Option>
              <Option value="U16">U16</Option>
              <Option value="U18">U18</Option>
              <Option value="Open">Open</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Image">
            <Upload
              beforeUpload={(file) => {
                setImageFile(file);
                return false;
              }}
              maxCount={1}
              listType="picture"
            >
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
