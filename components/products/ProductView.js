import Image from "next/image";
import Link from "next/link";
import classes from "../../app/products/productList.module.css";

export default function ProductView({ products }) {
  if (products.length === 0) {
    return (
      <div className={classes.emptyState}>
        <h2>No products found</h2>
        <p>Try changing search, category, or price range.</p>
        <Link href="/products" prefetch={false} className={classes.backButton}>
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className={classes.productGrid}>
      {products.map((product) => (
        <div key={product.id} className={classes.productCard}>
          <div className={classes.imageWrapper}>
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              loading="eager"
              className={classes.productImage}
            />
          </div>
          <h2 className={classes.productName}>{product.title}</h2>
          <p className={classes.productPrice}>${product.price.toFixed(2)}</p>
          <p className={classes.productCategory}>{product.category}</p>
          <p className={classes.productDescription}>
            {product.description.slice(0, 80)}...
          </p>
          <Link
            href={`/products/${product.id}`}
            prefetch={false}
            className={classes.viewDetails}
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
