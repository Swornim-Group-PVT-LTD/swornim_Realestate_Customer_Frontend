"use client";

import { usePathname } from "next/navigation";
import Navbar from "../navbar/navbar";
import styles from "./header.module.css";

export default function Header() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/dashboard") return null;

  return (
    <header className={styles.fixedFormContainer}>
      <Navbar />
    </header>
  );
}
