"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslations } from "next-intl";
import {
  Button,
  Flex,
  Select,
  DatePicker,
  Input,
  Image,
  Upload,
  Table,
  Tag,
} from "antd";
import dayjs, { Dayjs } from "dayjs";
import type { UploadFile, UploadProps } from "antd";
import type { ColumnsType } from "antd/es/table";
import { PlusOutlined } from "@ant-design/icons";

interface Tab4Props {
  playerId?: string;
  isLoggedIn?: boolean;
  gender?: string;
  birthday?: string;
  fideId?: string;
  image?: string;
}

interface MemberCategory {
  _id: string;
  name: string;
  code: string;
  price: number;
  duration_month: number;
  is_lifetime: boolean;
  description1: string;
  description2: string;
}

interface MemberRequest {
  _id: string;
  category_name: string;
  description?: string;
  status: "pending" | "approved" | "rejected";
  requested_at: string;
  processed_at?: string;
}

export default function Tab4item({
  playerId,
  isLoggedIn,
  gender: propGender,
  birthday: propBirthday,
  fideId: propFideId,
  image: propImage,
}: Tab4Props) {
  const t = useTranslations("Players");

  const [gender, setGender] = useState(propGender || "");
  const [birthday, setBirthday] = useState<Dayjs | null>(
    propBirthday ? dayjs(propBirthday) : null,
  );
  const [fideId, setFideId] = useState(propFideId || "");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState<MemberCategory[]>([]);
  const [requests, setRequests] = useState<MemberRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const hasPendingRequest = requests.some((req) => req.status === "pending");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(
    propImage || null,
  );

  // Category татах
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/membercategories`,
        );
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const fetchRequests = async () => {
    if (!playerId) return;
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/member-requests/${playerId}`,
        { withCredentials: true },
      );
      setRequests(res.data);
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 401) toast.error("Нэвтрээгүй байна.");
      else if (err.response?.status === 403)
        toast.error("Танд эрх хүрэхгүй байна.");
      else toast.error("Server алдаа гарлаа");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [playerId]);

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview && file.originFileObj)
      file.preview = await getBase64(file.originFileObj as File);
    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };
  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  const handleSubmit = async () => {
    if (hasPendingRequest)
      return toast.error(
        "Таны хүсэлт одоо шалгагдаж байна. Дахин илгээх боломжгүй.",
      );
    if (!gender || !birthday || !selectedCategory)
      return toast.error("Бүх талбарыг бөглөнө үү");
    if (!isLoggedIn) return toast.error("Нэвтэрсэн байх шаардлагатай");

    setLoading(true);
    try {
      let imageUrl = previewImage || "";

      if (fileList.length > 0 && fileList[0].originFileObj) {
        const formData = new FormData();
        formData.append("file", fileList[0].originFileObj);
        const uploadRes = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user/upload-profile`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          },
        );
        if (uploadRes.data.imageUrl) imageUrl = uploadRes.data.imageUrl;
      }

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/request-membership`,
        {
          gender,
          birthday,
          fide_id: fideId,
          categoryCodes: [selectedCategory],
          imageUrl,
        },
        { withCredentials: true },
      );

      if (res.data.success) {
        toast.success("Гишүүнчлэлийн хүсэлт амжилттай илгээгдлээ!");
        await fetchRequests();
        setGender("");
        setBirthday(null);
        setFideId("");
        setSelectedCategory("");
        setPreviewImage(null);
        setFileList([]);
      } else toast.error(res.data.msg || "Алдаа гарлаа");
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 401) toast.error("Нэвтрээгүй байна.");
      else toast.error("Server алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  };

  // AntD Table columns
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
  const columns: ColumnsType<MemberRequest> = [
    {
      title: "#",
      key: "index",
      render: (_, __, index) => indexOfFirstItem + index + 1,
    },
    {
      title: t("category"),
      dataIndex: "category_name",
      key: "category_name",
    },
    {
      title: t("description"),
      dataIndex: "description",
      key: "description",
      render: (text) => text || "-",
    },
    {
      title: t("status"),
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color =
          status === "pending"
            ? "gold"
            : status === "approved"
              ? "green"
              : "red";
        return <Tag color={color}>{t(status)}</Tag>;
      },
    },
    {
      title: t("requested_at"),
      dataIndex: "requested_at",
      key: "requested_at",
      render: (date: string) =>
        new Date(date).toLocaleString("mn-MN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {!hasPendingRequest && (
        <>
          <label className="font-semibold text-gray-700">
            {t("memCategory")}
          </label>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat._id}
                onClick={() => setSelectedCategory(cat.code)}
                className={`relative w-full bg-white rounded-2xl shadow-2xl overflow-hidden cursor-pointer transition-transform transform hover:-translate-y-2 hover:shadow-2xl ${
                  selectedCategory === cat.code
                    ? "border-2 border-blue-500"
                    : "border border-gray-200"
                }`}
              >
                {/* Top Shapes */}
                <div className="relative h-28">
                  <div className="absolute -top-10 -left-10 w-52 h-36 bg-gradient-to-br from-sky-400 to-blue-700 rounded-[60px] animate-pulse-slow"></div>
                  <div className="absolute -top-6 right-0 w-35 h-28 bg-gradient-to-br from-sky-300 to-blue-600 rounded-[60px] animate-pulse-slow"></div>

                  <div className="relative z-10 flex justify-between px-5 pt-8 text-white font-semibold">
                    <span className="text-lg tracking-wide">{cat.name}</span>
                    <span className="text-2xl font-bold text-align">
                      {cat.price === 0 ? "Free" : `${cat.price}₮`}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 py-4">
                  {!cat.is_lifetime && (
                    <p className="text-sm font-medium text-gray-700 mb-3">
                      Хугацаа: {cat.duration_month} сар
                    </p>
                  )}

                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    {cat.description1 && (
                      <li className="flex items-center gap-2">
                        <span className="text-blue-600 font-bold">✔</span>
                        {cat.description1}
                      </li>
                    )}
                    {cat.description2 && (
                      <li className="flex items-center gap-2">
                        <span className="text-blue-600 font-bold">✔</span>
                        {cat.description2}
                      </li>
                    )}
                  </ul>

                  {/* Button */}
                </div>
              </div>
            ))}
          </div>
          <div className=" border-b-2 border-gray-200"></div>

          <div className="flex justify-left gap-5">
            {!propGender && (
              <div className="flex flex-col gap-1">
                <label className="text-md text-gray-700">{t("gender")}</label>
                <Select
                  placeholder={t("select")}
                  value={gender}
                  onChange={(value) => setGender(value)}
                  showSearch
                  options={[
                    { value: "", label: t("select") },
                    { value: "male", label: t("male") },
                    { value: "female", label: t("female") },
                  ]}
                />
              </div>
            )}

            {!propBirthday && (
              <div className="flex flex-col gap-1">
                <label className="text-md text-gray-700">{t("birthday")}</label>
                <DatePicker
                  value={birthday}
                  onChange={(date: Dayjs | null) => setBirthday(date)}
                  format="YYYY-MM-DD"
                  allowClear
                />
              </div>
            )}

            {!propFideId && (
              <div className="flex flex-col gap-1">
                <label className="text-md text-gray-700">FIDE ID</label>
                <Input
                  placeholder="FIDE ID-ээ оруулна уу"
                  value={fideId}
                  onChange={(e) => setFideId(e.target.value)}
                />
              </div>
            )}

            {!propImage && (
              <div className="flex flex-col gap-1">
                <label className="text-md text-gray-700">
                  {t("profile_image")}
                </label>
                <Upload
                  action={`${process.env.NEXT_PUBLIC_API_URL}/api/user/upload-profile`}
                  listType="picture-card"
                  fileList={fileList}
                  onPreview={handlePreview}
                  onChange={handleChange}
                  maxCount={1} // зөвхөн нэг зураг
                  beforeUpload={(file) => {
                    const minSize = 200 * 1024;
                    const maxSize = 1024 * 1024;
                    const allowedTypes = [
                      "image/jpeg",
                      "image/png",
                      "image/jpg",
                    ];
                    if (
                      file.size < minSize ||
                      file.size > maxSize ||
                      !allowedTypes.includes(file.type)
                    ) {
                      toast.error("Зөвхөн 200KB-1MB JPG/PNG зураг оруулна уу");
                      return Upload.LIST_IGNORE;
                    }
                    return true;
                  }}
                >
                  {fileList.length >= 1 ? null : (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>

                {previewImage && (
                  <Image
                    preview={{
                      open: previewOpen,
                      src: previewImage,
                      onOpenChange: (visible) => setPreviewOpen(visible),
                      afterOpenChange: (visible) =>
                        !visible && setPreviewImage(null),
                    }}
                    src={previewImage}
                  />
                )}

                {previewImage && (
                  <Image
                    preview={{
                      open: previewOpen,
                      src: previewImage,
                      onOpenChange: (visible) => setPreviewOpen(visible),
                      afterOpenChange: (visible) =>
                        !visible && setPreviewImage(null),
                    }}
                    src={previewImage}
                  />
                )}
              </div>
            )}
          </div>
          <Flex gap="small" wrap>
            <Button
              color="green"
              variant="solid"
              loading={loading}
              onClick={handleSubmit}
            >
              {t("send")}
            </Button>
          </Flex>
        </>
      )}
      {hasPendingRequest && (
        <div className="p-4 bg-yellow-50 border border-yellow-300 rounded-lg text-yellow-800">
          Та гишүүнчлэлийн хүсэлт илгээсэн байна. Хүсэлт шалгагдаж дууссаны
          дараа ахин хүсэлт илгээх боломжтой!
        </div>
      )}
      <Table
        columns={columns}
        dataSource={requests}
        rowKey="_id"
        pagination={{
          current: currentPage,
          pageSize: itemsPerPage,
          total: requests.length,
          onChange: (page) => setCurrentPage(page),
          showSizeChanger: false,
        }}
      />

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
