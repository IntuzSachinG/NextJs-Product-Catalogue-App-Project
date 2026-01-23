import {
  fetchProducts,
  fetchCategories,
} from "../../DataFetching/productFetch";
import ProductView from "./ProductView";
import SearchBox from "./SearchBox";
import CategoryFilter from "./CategoryFilter";
import PriceRangeFilter from "./PriceRangeFilter";
import classes from "../../app/products/productList.module.css";

export default async function ProductListContainer({ searchParams }) {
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
      <h1 className={classes.title}>Dont minimize the GOAL....Shop Big</h1>
      <div className={classes.filters}>
        <SearchBox />
        <CategoryFilter categories={categories} />
        <PriceRangeFilter />
      </div>
      <ProductView products={filteredProducts} />
    </div>
  );
}
