"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import classes from "../../app/products/productList.module.css";

export default function PriceRangeFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialMin = searchParams.get("minPrice") || "";
  const initialMax = searchParams.get("maxPrice") || "";

  const [minPrice, setMinPrice] = useState(initialMin);
  const [maxPrice, setMaxPrice] = useState(initialMax);
  const [error, setError] = useState("");

  const applyFilter = () => {
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);

    if (!isNaN(min) && !isNaN(max) && min > max) {
      setError("Min price cannot be greater than max price");
      return;
    }

    setError("");

    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set("minPrice", minPrice);
    else params.delete("minPrice");

    if (maxPrice) params.set("maxPrice", maxPrice);
    else params.delete("maxPrice");

    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className={classes.priceFilter}>
      <input
        type="number"
        placeholder="Min Price"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        className={classes.priceInput}
        min="0"
      />
      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        className={classes.priceInput}
        min="0"
      />
      <button onClick={applyFilter} className={classes.applyBtn}>
        Apply
      </button>
      {error && <p className={classes.error}>{error}</p>}
    </div>
  );
}
