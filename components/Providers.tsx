"use client";

import { ConfigProvider } from "antd";
import React from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto, sans-serif",
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
