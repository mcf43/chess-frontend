"use client";

import React from "react";
import type { FormProps } from "antd";
import { Button, Form, Input } from "antd";

interface FormType {
  email: string;
  password: string;
  captcha: string;
}

type Props = {
  form: FormType;
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
  captcha: string;
  onLogin: () => void;
  onSwitch: (mode: "register" | "forgot") => void;
  t: any;
};

const LoginForm: React.FC<Props> = ({
  form,
  setForm,
  captcha,
  onLogin,
  onSwitch,
  t,
}) => {
  const onFinish: FormProps<FormType>["onFinish"] = (values) => {
    setForm(values);
    onLogin();
  };

  return (
    <Form
      name="login"
      layout="vertical"
      style={{ maxWidth: 400, margin: "0 auto" }}
      initialValues={form}
      onFinish={onFinish}
      autoComplete="off"
    >
      <h1 className="text-2xl font-bold p-3 text-center border-b border-[#d9d9d9]">
        {t("login")}
      </h1>

      <Form.Item
        label={t("email")}
        name="email"
        rules={[{ required: true, message: t("please") }]}
        style={{ marginTop: "2rem" }}
      >
        <Input
          placeholder={t("email")}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </Form.Item>

      <Form.Item
        label={t("password")}
        name="password"
        rules={[{ required: true, message: t("please") }]}
      >
        <Input.Password
          placeholder={t("password")}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
      </Form.Item>

      <Form.Item
        label="Captcha"
        name="captcha"
        rules={[{ required: true, message: t("please") }]}
      >
        <div className="flex gap-2">
          <Input
            placeholder=""
            value={form.captcha}
            onChange={(e) => setForm({ ...form, captcha: e.target.value })}
          />
          <div
            className="flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: captcha }}
          />
        </div>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" className="w-full mb-2">
          {t("login")}
        </Button>
      </Form.Item>
      <Form.Item>
        <Button
          type="default"
          htmlType="button"
          className="w-full mt-2"
          onClick={() => onSwitch("register")}
        >
          {t("register")}
        </Button>
      </Form.Item>

      <div className="text-right mt-2">
        <span
          className="text-blue-600 hover:underline cursor-pointer"
          onClick={() => onSwitch("forgot")}
        >
          {t("fpassword")}?
        </span>
      </div>
    </Form>
  );
};

export default LoginForm;
