"use client";

import { useEffect, useState } from "react";

// Next 16 with Cache Components refuses to prerender a client component that reads the current time
// during render, so the year is read after mount. 2026 is what the HTML shows until then.
export default function Year() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
