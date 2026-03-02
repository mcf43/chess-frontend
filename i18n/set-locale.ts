"use server";

import { cookies } from "next/headers";

const COOKIE = "locale";

export async function setLocale(locale: "en" | "mn") {
  // Persist for 1 year; adjust as needed
  (await cookies()).set(COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
