"use client";

import { useEffect, useState } from "react";
import { Form, Input, Button, Select, Avatar, Upload } from "antd";
import { UploadOutlined, EditOutlined } from "@ant-design/icons";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface TabFiveProps {
  playerId: string;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  gender?: string;
  image?: string;
  isLoggedIn?: boolean;
}

export default function TabFive({
  playerId,
  firstname,
  lastname,
  email,
  phone,
  gender,
  image,
  isLoggedIn,
}: TabFiveProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(image || "");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    form.setFieldsValue({ firstname, lastname, email, phone, gender });
  }, [firstname, lastname, email, phone, gender, form]);
  const handleUpload = async (file: File) => {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
    return false;
  };

  const handleFinish = async (values: any) => {
    if (!isLoggedIn) {
      toast.warning("Та нэвтрээгүй байна");
      return;
    }

    try {
      setLoading(true);
      let imageUrl = preview;
      if (uploadedFile) {
        const formData = new FormData();
        formData.append("file", uploadedFile);
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user/upload-profile`,
          formData,
          {
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        imageUrl = `${process.env.NEXT_PUBLIC_API_URL}${res.data.imageUrl}`;
        toast.success("Зураг амжилттай upload боллоо");
      }
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/${playerId}`,
        { ...values, image: imageUrl },
        { withCredentials: true },
      );
      toast.success("Мэдээлэл амжилттай шинэчлэгдлээ");
      setUploadedFile(null);
      setEditMode(false);
    } catch (err: any) {
      if (err.response?.status === 400) {
        toast.warning(
          err.response.data.msg || "Ийм мэдээлэлтэй хэрэглэгч байна",
        );
      } else {
        toast.error("Шинэчлэлт амжилтгүй боллоо");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="flex flex-col items-center mb-4 relative">
        {/*<Avatar size={128} src={preview || "/default-avatar.png"} />
        <p className="font-bold text-xl mt-2">
          {firstname} {lastname}
        </p>
        <p className="text-gray-500">{email}</p>*/}
      </div>
      <Form
        layout="vertical"
        form={form}
        onFinish={handleFinish}
        className="grid grid-cols-2 gap-4 max-w-2xl mx-auto"
      >
        <Form.Item label="Овог" name="lastname" rules={[{ required: true }]}>
          <Input disabled={!editMode} />
        </Form.Item>

        <Form.Item label="Нэр" name="firstname" rules={[{ required: true }]}>
          <Input disabled={!editMode} />
        </Form.Item>

        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input type="email" disabled={!editMode} />
        </Form.Item>

        <Form.Item label="Профайл зураг">
          <Upload
            showUploadList={false}
            beforeUpload={handleUpload}
            disabled={!editMode}
            fileList={[]}
          >
            <Button
              icon={<UploadOutlined />}
              loading={loading}
              className="mt-2"
            >
              Зураг солих
            </Button>
          </Upload>
        </Form.Item>

        <Form.Item label="Утас" name="phone">
          <Input disabled={!editMode} />
        </Form.Item>

        <Form.Item label="Хүйс" name="gender">
          <Select placeholder="Сонгох" disabled={!editMode}>
            <Select.Option value="male">Эрэгтэй</Select.Option>
            <Select.Option value="female">Эмэгтэй</Select.Option>
          </Select>
        </Form.Item>

        {/* Submit button full width */}
        <div className="col-span-2 flex gap-2">
          {editMode && (
            <Button type="primary" htmlType="submit" loading={loading}>
              Шинэчлэх
            </Button>
          )}
          {!editMode && isLoggedIn && (
            <Button
              icon={<EditOutlined />}
              className=""
              onClick={() => setEditMode(true)}
            >
              Засварлах
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
}
