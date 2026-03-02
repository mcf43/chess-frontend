"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginForm from "@/components/LoginForm/Login";
import RegisterForm from "@/components/LoginForm/Register";
import ForgotPasswordForm from "@/components/LoginForm/ForgotPassword";

export default function AuthPage() {
  const t = useTranslations("Login");

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    captcha: "",
  });
  const [registerForm, setRegisterForm] = useState({
    email: "",
    password: "",
    lname: "",
    fname: "",
    phone: "",
  });
  const [forgotForm, setForgotForm] = useState({ email: "" });
  const [captcha, setCaptcha] = useState("");
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");

  const loadCaptcha = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/captcha`,
        {
          responseType: "text",
        },
      );
      setCaptcha(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Captcha load failed");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        loginForm,
        {
          withCredentials: true,
        },
      );

      const userRole = res.data.user.role;
      const userId = res.data.user.id;

      toast.success("Login successful!");

      if (userRole === "admin") {
        window.location.href = "/dashboard";
      } else {
        window.location.href = `/players/${userId}`;
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
      loadCaptcha();
    }
  };

  useEffect(() => {
    loadCaptcha();
  }, []);
  const register = async (values: any) => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
        values,
      );

      toast.success(res.data.message);
      setMode("login");
    } catch (err: any) {
      // backend-ийн message-г гаргах
      const message =
        err.response?.data?.message || err.message || t("register_failed");
      toast.error(message);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="bg-white shadow-lg rounded-xl flex flex-col md:flex-row max-w-sm w-full overflow-hidden">
        <div className="flex-[2] p-5 flex flex-col justify-center h-full">
          {mode === "login" && (
            <LoginForm
              form={loginForm}
              setForm={setLoginForm}
              captcha={captcha}
              onLogin={login}
              onSwitch={setMode}
              t={t}
            />
          )}
          {mode === "register" && (
            <RegisterForm
              onRegister={register}
              onBack={() => setMode("login")}
              t={t}
            />
          )}
          {mode === "forgot" && (
            <ForgotPasswordForm
              form={forgotForm}
              setForm={setForgotForm}
              onBack={() => setMode("login")}
              t={t}
            />
          )}
        </div>
      </div>
    </div>
  );
}
