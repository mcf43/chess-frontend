"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

interface UserType {
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  role?: string;
}

export default function Myprofile() {
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:5000/api/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch((err) =>
        toast.error(err.response?.data?.msg || "Failed to load profile"),
      );
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="w-full h-full mx-auto bg-white border border-gray-200 p-6 rounded-xl shadow-md">
      <h1 className="text-lg font-semibold mb-5">Profile</h1>
      <div className="space-y-6">
        <div className="p-5 border border-gray-200 rounded-2xl">
          <p>
            <strong>Firstname:</strong> {user.firstname}
          </p>
          <p>
            <strong>Lastname:</strong> {user.lastname}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          {user.phone && (
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
          )}
          {user.role && (
            <p>
              <strong>Role:</strong> {user.role}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
