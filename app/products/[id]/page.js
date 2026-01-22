import Link from "next/link";
import Image from "next/image";
import classes from "./productDetail.module.css";

async function fetchProduct(id) {
  if (!id || isNaN(Number(id))) return null;

  try {
    const res = await fetch(`${process.env.API_URL}/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const text = await res.text();
    if (!text) return null;

    return JSON.parse(text);
  } catch {
    return null;
  }
}

export default async function ProductDetail({ params }) {
  const { id } = await params;

  const product = await fetchProduct(id);

  if (!product) {
    return (
      <div className={classes.emptyState}>
        <h2>Product not found</h2>
        <p>The product may have been removed or is unavailable.</p>
        <Link href="/products" className={classes.backButton}>
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className={classes.container}>
      <div className={classes.productDetail}>
        <div className={classes.imageWrapper}>
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="eager"
            className={classes.productImage}
          />
        </div>

        <div className={classes.info}>
          <h1 className={classes.title}>{product.title}</h1>
          <p className={classes.category}>{product.category}</p>
          <p className={classes.price}>${product.price.toFixed(2)}</p>
          <p className={classes.description}>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
