"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import classes from "./main-header.module.css";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  if (isActive) {
    return null;
  }

  return (
    <Link href={href} prefetch={false} className={classes.link}>
      {children}
    </Link>
  );
}
