"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import classes from "../../app/products/productList.module.css";


export default function SearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initial = searchParams.get("search") || "";
  const [value, setValue] = useState(initial);

  const handleInputChange = (e) => {
    const nextValue = e.target.value;
    setValue(nextValue);

    const params = new URLSearchParams(searchParams.toString());
    const trimmedValue = nextValue.trim();

    if (trimmedValue) {
      params.set("search", trimmedValue);
    } else {
      params.delete("search");
    }

    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  return (
    <input
      className={classes.searchInput}
      type="text"
      placeholder="Search products..."
      value={value}
      onChange={handleInputChange}
    />
  );
}
