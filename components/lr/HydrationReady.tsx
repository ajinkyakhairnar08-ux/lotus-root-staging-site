"use client";

import { useEffect } from "react";
import { markReady, resetReady } from "@/lib/lr/ready";

/** Renders nothing. Its effect runs after the surrounding page has hydrated (or mounted on a client navigation). */
export default function HydrationReady() {
  useEffect(() => {
    markReady();
    return resetReady;
  }, []);
  return null;
}
