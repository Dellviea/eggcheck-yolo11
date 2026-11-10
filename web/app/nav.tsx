"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/", teks: "Beranda" },
  { href: "/tentang", teks: "Tentang" },
  { href: "/evaluasi", teks: "Evaluasi" },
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
          className="rounded-full px-3 py-1.5 text-teks2 hover:bg-kartu aria-[current=page]:bg-kartu aria-[current=page]:font-medium aria-[current=page]:text-teks"
        >
          {m.teks}
        </Link>
      ))}
    </nav>
  );
}
