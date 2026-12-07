"use client";

import SwornimLogo from "../../public/swornim-group.png";
import Image from "next/image";
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/agent", label: "Agent" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const homeLinks = [
  { href: "/", label: "Home" },
  { href: "/#available-properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/agent", label: "Agents" },
  { href: "/about", label: "About" },
];

export default function NavbarItem() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/dashboard";

  return (
    <Navbar className={isHome ? styles.homeNav : styles.nav}>
      <NavbarBrand as={Link} href="/">
        <Image className={styles.brandLogo} src={SwornimLogo} alt="Swornim Group" width={88} height={55} priority />
      </NavbarBrand>
      <div className={styles.actions}>
        {isHome ? (
          <Link className={styles.homeContact} href="/contact">Contact us</Link>
        ) : (
          <Link href="/contactAgentForm" className={styles.appointment}>
            <span>Book an appointment</span>
            <CalendarDaysIcon aria-hidden="true" />
          </Link>
        )}
        <NavbarToggle aria-label="Toggle navigation" />
      </div>
      <NavbarCollapse>
        {(isHome ? homeLinks : links).map(({ href, label }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"))
            || (isHome && href === "/");
          return (
            <NavbarLink
              key={href}
              as={Link}
              href={href}
              aria-current={active ? "page" : undefined}
              className={isHome ? styles.homeLink : styles.link}
            >
              {label}
            </NavbarLink>
          );
        })}
      </NavbarCollapse>
    </Navbar>
  );
}
