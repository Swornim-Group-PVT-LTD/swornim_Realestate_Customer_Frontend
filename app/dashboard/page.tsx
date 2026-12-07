import Image from "next/image";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import SwornimLogo from "../../public/swornim-group.png";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import Agent from "../agent/page";
import ServiceLists from "../services/servicelists";
import Listings from "../product/listings";
import ProductsByPrice from "../product/productByPrice/productByPrice";
import HomeNavigation from "./homeNavigation";
import HomeSearch from "./homeSearch";
import PropertyActions from "./propertyActions";
import styles from "./home.module.css";

const montserrat = Montserrat({ subsets: ["latin"] });

export default function Dashboard() {
  return (
    <div className={`${styles.home} ${montserrat.className}`}>
      <section id="home" className={styles.hero} aria-labelledby="home-title">
        <Image
          className={styles.heroImage}
          src="/swornim-terrace.webp"
          alt=""
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <header className={styles.heroHeader}>
          <Link href="/" className={styles.brand}>
            <Image src={SwornimLogo} alt="Swornim Group" width={92} height={58} />
          </Link>
          <HomeNavigation />
        </header>

        <div className={styles.heroContent}>
          <h1 id="home-title">Find a place <strong>to call home.</strong></h1>
          <HomeSearch />
          <PropertyActions />
        </div>
        <a className={styles.scroll} href="#available-properties">
          Scroll for properties <ChevronDownIcon aria-hidden="true" />
        </a>
      </section>

      <section id="available-properties" className={styles.available} aria-label="Buy and rent">
        <Listings available />
      </section>

      <section id="services" className={styles.services} aria-label="Our services">
        <ServiceLists />
      </section>

      <section className={styles.completed} aria-label="Sold and leased">
        <ProductsByPrice />
      </section>

      <section id="team" className={styles.team} aria-label="Meet our team">
        <Agent />
      </section>
    </div>
  );
}
