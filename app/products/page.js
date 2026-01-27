import { Suspense } from "react";
import ProductListContainer from "@/components/products/ProductListContainer";
import classes from "./productList.module.css";

export default function AllProducts({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className={classes.loader}>
          <div className={classes.spinner}></div>
        </div>
      }
    >
      <ProductListContainer searchParams={searchParams} />
    </Suspense>
  );
}
