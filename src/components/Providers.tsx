"use client";

import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Loader from "@/components/Loader";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <SmoothScroll>{children}</SmoothScroll>
    </>
  );
}
