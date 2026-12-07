import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Agent from "../agent/page";
import ServiceLists from "../services/servicelists";
import Listings from "../product/listings";
import ProductsByPrice from "../product/productByPrice/productByPrice";
import HomeSearch from "./homeSearch";
import styles from "./home.module.css";

export default function Dashboard() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroInner}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Mero Real Estate</p>
            <h1 id="home-title">Discover your future.<br /><em>Find the perfect property.</em></h1>
            <p className={styles.tagline}>
              Find a place to call home. Explore properties for sale and rent with Mero Real Estate.
            </p>
            <a className={styles.cta} href="#available-properties">
              Explore properties <ArrowRightIcon aria-hidden="true" />
            </a>
          </div>
          <div className={styles.showcase}>
            <Image
              src="/swornim-villa.webp"
              alt="Architectural rendering of a contemporary villa with glass terraces and a landscaped garden"
              width={1200}
              height={900}
              sizes="(max-width: 760px) 92vw, (max-width: 1280px) 55vw, 670px"
              priority
            />
          </div>
          <HomeSearch />
        </div>
      </section>

      <section id="available-properties" className={styles.available} aria-label="Buy and rent">
        <Listings available />
      </section>

      <section className={styles.services} aria-label="Our services">
        <ServiceLists />
      </section>

      <section className={styles.completed} aria-label="Sold and leased">
        <ProductsByPrice />
      </section>

      <section className={styles.team} aria-label="Meet our team">
        <Agent />
      </section>
    </div>
  );
}
