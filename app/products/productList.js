import Link from "next/link";
import Image from "next/image";
import classes from "./productList.module.css"; 
import { Suspense } from "react";

async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}

export default async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <div className={classes.container}>
      <h1 className={classes.title}>Products</h1>
      <div className={classes.productGrid}>
        {products.map((product) => (
          <div key={product.id} className={classes.productCard}>
            <div className={classes.imageWrapper}>
              <Image
                src={product.image}
                alt={product.title}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 33vw"
                className={classes.productImage}
              />
            </div>
            <h2 className={classes.productName}>{product.title}</h2>
            <p className={classes.productPrice}>${product.price.toFixed(2)}</p>
            <p className={classes.productCategory}>{product.category}</p>
            <p className={classes.productDescription}>
              {product.description.slice(0, 80)}...
            </p>
              <Suspense fallback={<p className={classes.loading}>Fetching products...</p>}>
            <Link href={`/products/${product.id}`} className={classes.viewDetails}>
              View Details
            </Link>
            </Suspense>
          </div>
        ))}
      </div>
    </div>
  );
}

