import { Suspense } from "react";
import ProductsPage from "./productList";
import classes from "./productList.module.css"

export default function AllProducts() {
  return (
    <>
     <Suspense fallback={<p className={classes.loading}>Fetching products...</p>}>
          <ProductsPage />
        </Suspense>
    </>
  );
}
