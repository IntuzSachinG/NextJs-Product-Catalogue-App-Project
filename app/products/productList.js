import Link from "next/link";
import Image from "next/image";
import SearchBox from "./SearchBox";
import CategoryFilter from "./CategoryFilter";
import PriceRangeFilter from "./PriceRangeFilter";
import classes from "./productList.module.css";

async function fetchProducts() {
  try {
    const res = await fetch(process.env.API_URL, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function fetchCategories() {
  try {
    const res = await fetch(`${process.env.API_URL}/categories`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;

  const search = params?.search?.toLowerCase() || "";
  const category = params?.category?.toLowerCase() || "";
  const minPrice = parseFloat(params?.minPrice) || 0;
  const maxPrice = parseFloat(params?.maxPrice) || Infinity;

  const [products, categories] = await Promise.all([
    fetchProducts(),
    fetchCategories(),
  ]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search);
    const matchesCategory = category
      ? product.category.toLowerCase() === category
      : true;
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className={classes.container}>
      <h1 className={classes.title}>Products</h1>

      <div className={classes.filters}>
        <SearchBox />
        <CategoryFilter categories={categories} />
        <PriceRangeFilter />
      </div>

      {filteredProducts.length === 0 ? (
        <div className={classes.emptyState}>
          <h2>No products found</h2>
          <p>Try changing search, category, or price range.</p>
          <Link href="/products" className={classes.backButton}>
            Back to Products
          </Link>
        </div>
      ) : (
        <div className={classes.productGrid}>
          {filteredProducts.map((product) => (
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
              <p className={classes.productPrice}>
                ${product.price.toFixed(2)}
              </p>
              <p className={classes.productCategory}>{product.category}</p>

              <p className={classes.productDescription}>
                {product.description.slice(0, 80)}...
              </p>

              <Link
                href={`/products/${product.id}`}
                className={classes.viewDetails}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
