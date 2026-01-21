import Image from "next/image";
import classes from "./productDetail.module.css";


async function fetchProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

export default async function ProductDetail({ params }) {
  const { id } = await params; 
  const product = await fetchProduct(id);
  

  return (
    <div className={classes.container}>
      <div className={classes.productDetail}>
        <div className={classes.imageWrapper}>
          <Image
            src={product.image}
            alt={product.title}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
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

