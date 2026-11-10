"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/", teks: "Beranda" },
  { href: "/dataset", teks: "Dataset" },
  { href: "/evaluasi", teks: "Evaluasi" },
  { href: "/tentang", teks: "Tentang" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 text-sm" aria-label="Menu utama">
      {MENU.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          aria-current={path === m.href ? "page" : undefined}
          className="nav-tab rounded-full px-2.5 py-1.5 sm:px-3"
        >
          {m.teks}
        </Link>
      ))}
    </nav>
  );
}
