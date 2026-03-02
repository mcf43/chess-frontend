"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";

type Props = { children: ReactNode };

// ✅ Login шаардлагатай route-уудын array
const protectedRoutes = ["/dashboard"];

export default function ConditionalLayout({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const showHeaderFooter = !pathname.startsWith("/dashboard");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const isProtected = protectedRoutes.some((route) =>
      pathname.startsWith(route),
    );

    if (isProtected) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/me`, {
          withCredentials: true,
        })
        .then((res) => {
          setIsLoggedIn(res.data.isLoggedIn);
          setCheckingAuth(false);
          if (!res.data.isLoggedIn) router.push("/");
        })
        .catch(() => {
          setIsLoggedIn(false);
          setCheckingAuth(false);
          router.push("/");
        });
    } else {
      setCheckingAuth(false);
    }
  }, [pathname, router]);
  if (checkingAuth) return <div>Loading...</div>;
  return (
    <div className="flex flex-col min-h-screen">
      {showHeaderFooter && (
        <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      )}

      <main className={`flex-1 ${showHeaderFooter ? "pt-[74px]" : ""}`}>
        {children}
      </main>

      {showHeaderFooter && <Footer />}
    </div>
  );
}
