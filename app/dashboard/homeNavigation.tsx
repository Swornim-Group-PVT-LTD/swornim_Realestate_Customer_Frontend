"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import styles from "./home.module.css";

const links = [
  { href: "#home", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "#available-properties", label: "Properties" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Our team" },
  { href: "/contact", label: "Contact us" },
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
      <nav id="homepage-navigation" className={styles.heroNav} aria-label="Main navigation">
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
    </>
  );
}
