"use client";

import { useEffect, useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

import TabOne from "@/components/UserProfile/Tab1item";
import TabTwo from "@/components/UserProfile/Tab2item";
import TabThree from "@/components/UserProfile/Tab3item";
import TabFour from "@/components/UserProfile/Tab4item";

interface User {
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  rank?: string;
  role: string;
  fide_id?: string;
  fide_title?: string;
  pro_user?: string;
  image?: string; // profile image URL
}

const tabs = [TabOne, TabTwo, TabThree, TabFour];

export default function UserPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  // Image upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Fetch user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    const expiry = localStorage.getItem("token_expiry");
    const role = localStorage.getItem("role");

    if (!token || !expiry || new Date().getTime() > Number(expiry)) {
      toast.error("Token expired or not found");
      router.push("/login");
      return;
    }

    if (role !== "user") {
      toast.error("You are not authorized");
      router.push("/dashboard");
      return;
    }

    axios
      .get("http://localhost:5000/api/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        if (res.data.image)
          setPreview(`http://localhost:5000${res.data.image}`);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch user info");
      })
      .finally(() => setLoading(false));
  }, [router]);

  // Handle file select
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file)); // Local preview
    }
  };

  // Upload image to backend
  const handleUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setUploading(true);
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/user/upload-profile",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.imageUrl)
        setPreview(`http://localhost:5000${res.data.imageUrl}`);
      toast.success("Зураг амжилттай хадгалагдлаа!");
      setSelectedFile(null);
    } catch (err) {
      console.error(err);
      toast.error("Upload амжилтгүй боллоо");
    } finally {
      setUploading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Мэдээлэл ачаалж байна...</p>
      </div>
    );

  if (!user) return null;

  const ActiveComponent = tabs[activeTab];

  return (
    <div className="container mx-auto flex flex-col items-start py-10">
      <div className="text-3xl font-bold mb-6">
        {user.firstname} {user.lastname}
      </div>

      <div className="grid grid-cols-4 gap-4 w-full">
        {/* Profile Card */}
        <div className="bg-white flex flex-col items-center shadow rounded-lg p-4">
          <div className="w-full h-[360px] overflow-hidden bg-gray-200 flex items-center justify-center mb-4">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-white font-bold text-3xl cursor-pointer">
                + Upload
              </span>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="fileUpload"
          />

          {selectedFile && (
            <button
              onClick={handleUpload}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Save"}
            </button>
          )}

          {/* User info */}
          <div className="mt-4 text-left w-full space-y-1">
            <p>
              <strong>Нэр:</strong> {user.firstname} {user.lastname}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            {user.phone && (
              <p>
                <strong>Утас:</strong> {user.phone}
              </p>
            )}
            {user.rank && (
              <p>
                <strong>Rank:</strong> {user.rank}
              </p>
            )}
            {user.fide_id && (
              <p>
                <strong>FIDE ID:</strong> {user.fide_id}
              </p>
            )}
            {user.fide_title && (
              <p>
                <strong>FIDE Title:</strong> {user.fide_title}
              </p>
            )}
            {user.pro_user && (
              <p>
                <strong>Pro User:</strong> {user.pro_user}
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-red-200 w-full shadow rounded-lg p-4 col-span-3">
          <div className="flex space-x-2 mb-4">
            {["Tab 1", "Tab 2", "Tab 3", "Tab 4"].map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                  activeTab === idx
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-red-200 w-full shadow rounded-lg p-4 min-h-[100px]">
            <ActiveComponent />
          </div>
        </div>
      </div>
    </div>
  );
}
