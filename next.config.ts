import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["localhost"],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
