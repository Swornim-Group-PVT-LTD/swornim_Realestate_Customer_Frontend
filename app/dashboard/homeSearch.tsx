"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { emptyFilters } from "../search/filters";
import styles from "./home.module.css";

const modes = ["Buy", "Rent"] as const;

export default function HomeSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<(typeof modes)[number]>("Buy");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const filters = {
      ...emptyFilters,
      PropertyStatus: mode,
      Location: String(data.get("location") ?? "").trim(),
      MaxPrice: String(data.get("price") ?? ""),
    };
    const query = new URLSearchParams({ filters: JSON.stringify(filters) });
    router.push(`/search/results?${query}`);
  }

  return (
    <form className={styles.search} aria-label="Find a property" onSubmit={search}>
      <div className={styles.modes} role="group" aria-label="Property status">
        {modes.map((item) => (
          <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className={styles.fields}>
        <label>
          <span><MapPinIcon aria-hidden="true" /> Location</span>
          <input type="search" name="location" placeholder="City or suburb" />
        </label>
        <label>
          <span>Max price</span>
          <input type="number" name="price" min="0" step="any" placeholder="Any price" />
        </label>
        <button className={styles.submit} type="submit" aria-label="Search properties">
          <MagnifyingGlassIcon aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
