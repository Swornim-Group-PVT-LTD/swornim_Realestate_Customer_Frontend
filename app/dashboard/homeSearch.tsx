"use client";

import {
  ArrowsPointingOutIcon, ChevronDownIcon, HomeModernIcon, MagnifyingGlassIcon,
  MapPinIcon, Squares2X2Icon, TagIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { parseFilters } from "../search/filters";
import styles from "./home.module.css";

function Filter({ label, icon: Icon, children }: {
  label: string;
  icon: typeof MapPinIcon;
  children: ReactNode;
}) {
  return (
    <details name="homepage-filters" className={styles.filter}>
      <summary>
        <Icon aria-hidden="true" />
        <span>{label}</span>
        <ChevronDownIcon aria-hidden="true" />
      </summary>
      <div className={styles.filterOptions}>{children}</div>
    </details>
  );
}

export default function HomeSearch() {
  const router = useRouter();

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const data = new FormData(event.currentTarget);
    const filters = parseFilters(JSON.stringify(Object.fromEntries(data)));
    const query = new URLSearchParams();
    if (Object.values(filters).some(Boolean)) {
      query.set("filters", JSON.stringify(filters));
    }
    if (submitter?.getAttribute("name") === "advanced") query.set("advanced", "1");
    router.push(query.size ? `/search/results?${query}` : "/search/results");
  }

  return (
    <form
      className={styles.search}
      aria-label="Find a property"
      onSubmit={search}
      onInvalid={(event) => {
        const field = event.target instanceof HTMLElement ? event.target.closest("details") : null;
        if (field) field.open = true;
      }}
    >
      <div className={styles.fields}>
        <Filter label="Location" icon={MapPinIcon}>
          <label>
            City, suburb or address
            <input type="search" name="Location" />
          </label>
        </Filter>
        <Filter label="Type" icon={HomeModernIcon}>
          <label>
            Listing type
            <select name="PropertyStatus">
              <option value="">Any</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </label>
        </Filter>
        <Filter label="Rooms" icon={Squares2X2Icon}>
          <label>
            Bedrooms
            <input type="number" name="RoomCount" min="0" step="1" />
          </label>
        </Filter>
        <Filter label="Floor area" icon={ArrowsPointingOutIcon}>
          <label>
            Minimum area
            <input type="number" name="MinArea" min="0" step="any" />
          </label>
          <label>
            Maximum area
            <input type="number" name="MaxArea" min="0" step="any" />
          </label>
        </Filter>
        <Filter label="Price" icon={TagIcon}>
          <label>
            Minimum price
            <input type="number" name="MinPrice" min="0" step="1" />
          </label>
          <label>
            Maximum price
            <input type="number" name="MaxPrice" min="0" step="1" />
          </label>
        </Filter>
        <button className={styles.submit} type="submit">
          <MagnifyingGlassIcon aria-hidden="true" /> Search
        </button>
      </div>
      <button className={styles.advanced} type="submit" name="advanced">
        Advanced search
      </button>
    </form>
  );
}
