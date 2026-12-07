import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import styles from "./home.module.css";

function listingsHref(status: "Buy" | "Rent") {
  const query = new URLSearchParams({ filters: JSON.stringify({ PropertyStatus: status }) });
  return `/search/results?${query}`;
}

const actions = [
  { title: "Sell", description: "Talk to an agent about selling", href: "/contactAgentForm", image: "/property-sell.webp" },
  { title: "Buy", description: "Browse homes for sale", href: listingsHref("Buy"), image: "/property-buy.webp" },
  { title: "Rent", description: "Browse homes for rent", href: listingsHref("Rent"), image: "/property-rent.webp" },
  { title: "Join", description: "Ask about joining our team", href: "/contact#enquiry-heading", image: "/property-join.webp" },
];

export default function PropertyActions() {
  return (
    <nav id="property-actions" className={styles.propertyActions} aria-label="Real estate options">
      {actions.map(({ title, description, href, image }) => (
        <Link key={title} href={href} className={styles.propertyAction}>
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 210px, 45vw"
            unoptimized
          />
          <span className={styles.actionContent}>
            <span className={styles.actionTitle}>{title}</span>
            <span className={styles.actionDescription}>{description}</span>
          </span>
          <span className={styles.actionArrow}>
            <ArrowRightIcon aria-hidden="true" />
          </span>
        </Link>
      ))}
    </nav>
  );
}
