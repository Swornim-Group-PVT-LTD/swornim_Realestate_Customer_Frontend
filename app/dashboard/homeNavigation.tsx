"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon, HomeIcon, KeyIcon } from "@heroicons/react/24/outline";
import styles from "./home.module.css";

const links = [
  { href: "#home", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "#available-properties", label: "Properties" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Our team" },
];

export default function HomeNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={styles.menu}
        type="button"
        aria-controls="homepage-navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Menu <ChevronDownIcon aria-hidden="true" />
      </button>
      <div id="homepage-navigation" className={styles.navigationPanel}>
        <nav className={styles.heroNav} aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === "#home" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <nav className={styles.loginLinks} aria-label="Account login">
          <Link href="/login/buyer" onClick={() => setOpen(false)}>
            <HomeIcon aria-hidden="true" /> Login as buyer
          </Link>
          <Link href="/login/seller" onClick={() => setOpen(false)}>
            <KeyIcon aria-hidden="true" /> Login as seller
          </Link>
        </nav>
      </div>
    </>
  );
}
