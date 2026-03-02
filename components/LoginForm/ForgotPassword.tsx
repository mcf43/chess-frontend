"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { Modal, Form, Input, Button } from "antd";
import { PASSWORD_REGEX } from "@/utils/validation";

interface FormType {
  email: string;
}

type Props = {
  form: FormType;
  setForm: Dispatch<SetStateAction<FormType>>;
  onBack: () => void;
  t: any;
};

export default function ForgotPasswordForm({
  form,
  setForm,
  onBack,
  t,
}: Props) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [time, setTime] = useState(600);
  const [loading, setLoading] = useState(false);

  // Timer
  useEffect(() => {
    if (!open || time <= 0) return;
    const i = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(i);
  }, [open, time]);

  const onFinish = async (values: FormType) => {
    setForm(values);
    if (!values.email) return toast.error(t("email_required"));

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email: values.email,
      });
      toast.success(t("code_sent"));
      setOpen(true);
      setTime(600);
    } catch (e: any) {
      toast.error(e.response?.data?.msg || t("failed"));
    } finally {
      setLoading(false);
    }
  };

  const reset = async () => {
    if (password.length < 6) return toast.error(t("password_short"));
    if (password !== repeat) return toast.error(t("password_not_match"));
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email: form.email,
        code,
        password,
      });
      toast.success(t("password_updated"));
      setOpen(false);
      onBack();
    } catch (e: any) {
      toast.error(e.response?.data?.msg || t("error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Form
        name="forgot-password"
        layout="vertical"
        style={{ maxWidth: 400, width: "100%", margin: "0 auto" }}
        initialValues={form}
        onFinish={onFinish}
        autoComplete="off"
      >
        <h1 className="text-2xl font-bold text-center border-b border-[#d9d9d9] p-3 mb-4">
          {t("fpassword")}
        </h1>

        <Form.Item
          label={t("email")}
          name="email"
          rules={[{ required: true, message: t("please") }]}
          style={{ marginTop: "2rem" }}
        >
          <Input
            type="email"
            placeholder={t("email")}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </Form.Item>

        <Form.Item style={{ marginTop: "1rem" }}>
          <Button type="primary" block htmlType="submit" loading={loading}>
            {t("send")}
          </Button>
        </Form.Item>

        <Form.Item style={{ marginTop: "0.5rem" }}>
          <Button type="default" block onClick={onBack}>
            {t("back")}
          </Button>
        </Form.Item>
      </Form>

      {/* Ant Design Modal */}
      <Modal
        title={<h1 className="text-2xl font-bold">{t("fpassword")}</h1>}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        centered
        width={400}
      >
        <p className="text-sm text-gray-500 mb-2">
          {t("time")}: {Math.floor(time / 60)}:
          {String(time % 60).padStart(2, "0")}
        </p>

        <Form layout="vertical">
          <Form.Item
            label="6 digit code"
            rules={[{ required: true, message: t("please") }]}
            style={{ marginTop: "0.5rem" }}
          >
            <Input value={code} onChange={(e) => setCode(e.target.value)} />
          </Form.Item>

          <Form.Item
            label={t("npassword")}
            name="newPassword"
            rules={[
              { required: true, message: t("please") },
              { pattern: PASSWORD_REGEX, message: t("please_do") },
            ]}
            style={{ marginTop: "0.5rem" }}
          >
            <Input.Password
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Item>
          <p className="text-xs text-gray-500 mt-1">{t("password_helper")}</p>

          <Form.Item
            label={t("rpassword")}
            rules={[{ required: true, message: t("please") }]}
            style={{ marginTop: "0.5rem" }}
          >
            <Input.Password
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: "1rem" }}>
            <Button type="primary" block onClick={reset} loading={loading}>
              {t("change")}
            </Button>
          </Form.Item>

          <Form.Item style={{ marginTop: "0.5rem" }}>
            <Button type="default" block onClick={() => setOpen(false)}>
              {t("back")}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
