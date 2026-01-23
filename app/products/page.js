import { Suspense } from "react";
import ProductListContainer from "@/components/products/ProductListContainer";
import classes from "./productList.module.css";

export default function AllProducts({ searchParams }) {
  return (
    <Suspense
      fallback={<p className={classes.loading}>Fetching products...</p>}
    >
      <ProductListContainer searchParams={searchParams} />
    </Suspense>
  );
}
