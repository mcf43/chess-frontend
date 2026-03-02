"use client";

import { Form, Input, Button } from "antd";
import { toast } from "react-toastify";
import { PASSWORD_REGEX } from "@/utils/validation";
import React from "react";

interface FormType {
  email: string;
  password: string;
  lname: string;
  fname: string;
  phone: string;
}

type Props = {
  onRegister: (values: FormType) => Promise<void>;
  onBack: () => void;
  t: any;
};

export default function RegisterForm({ onRegister, onBack, t }: Props) {
  const [loading, setLoading] = React.useState(false);
  const [formInstance] = Form.useForm<FormType>();

  const handleRegister = async (values: FormType) => {
    setLoading(true);
    try {
      await onRegister(values);
      formInstance.resetFields(); // Form state цэвэрлэх
    } catch (err: any) {
      toast.error(err?.message || t("register_failed"));
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    formInstance.resetFields();
    onBack();
  };

  return (
    <Form
      form={formInstance}
      layout="vertical"
      style={{ maxWidth: 400, margin: "0 auto" }}
      onFinish={handleRegister}
      autoComplete="off"
    >
      <h1 className="text-2xl font-bold text-center border-b border-[#d9d9d9] p-3 mb-6">
        {t("register")}
      </h1>

      <Form.Item
        label={t("lname")}
        name="lname"
        rules={[{ required: true, message: t("please") }]}
      >
        <Input placeholder={t("lname")} />
      </Form.Item>

      <Form.Item
        label={t("fname")}
        name="fname"
        rules={[{ required: true, message: t("please") }]}
      >
        <Input placeholder={t("fname")} />
      </Form.Item>

      <Form.Item
        label={t("phone")}
        name="phone"
        rules={[
          { required: true, message: t("please") },
          { pattern: /^\d{8}$/, message: t("please_phone") },
        ]}
        normalize={(value) => value.replace(/\D/g, "").slice(0, 8)} // зөвхөн 8 тоо
      >
        <Input placeholder={t("phone")} inputMode="numeric" />
      </Form.Item>

      <Form.Item
        label={t("email")}
        name="email"
        rules={[
          { required: true, message: t("please") },
          { type: "email", message: t("please_email") },
        ]}
      >
        <Input placeholder={t("email")} />
      </Form.Item>

      <Form.Item
        label={t("password")}
        name="password"
        rules={[
          { required: true, message: t("please") },
          { pattern: PASSWORD_REGEX, message: t("please_do") },
        ]}
      >
        <Input.Password placeholder={t("password")} />
      </Form.Item>
      <p className="text-xs text-gray-500 mt-1">{t("password_helper")}</p>

      <Form.Item>
        <Button type="primary" block htmlType="submit" loading={loading}>
          {t("register")}
        </Button>
      </Form.Item>

      <Form.Item>
        <Button type="default" block onClick={handleBack}>
          {t("back")}
        </Button>
      </Form.Item>
    </Form>
  );
}
