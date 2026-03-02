"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

interface User {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
}

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      toast.error("Please login first");
      router.push("/login");
      return;
    }

    if (role !== "admin") {
      toast.error("Access denied");
      router.push("/dashboard");
      return;
    }

    axios
      .get("http://localhost:5000/api/user/all", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch users");
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <p>Loading...</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Users</h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li
            key={user._id}
            className="p-4 border rounded hover:bg-gray-100 cursor-pointer"
            onClick={() => router.push(`/users/${user._id}`)}
          >
            {user.firstname} {user.lastname} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
