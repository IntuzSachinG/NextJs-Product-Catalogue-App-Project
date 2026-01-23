"use client";

import { useRouter, useSearchParams } from "next/navigation";
import classes from "../../app/products/productList.module.css";

export default function CategoryFilter({ categories }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "";

  function handleChange(e) {
    const selected = e.target.value;
    const params = new URLSearchParams(searchParams.toString());

    if (selected) {
      params.set("category", selected);
    } else {
      params.delete("category");
    }

    router.push(`/products?${params.toString()}`, { scroll: false });
  }

  return (
    <select
      className={classes.categorySelect}
      value={currentCategory}
      onChange={handleChange}
    >
      <option value="">All Categories</option>

      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}
