import classes from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <main className={classes.main}>
        <h1>Welcome to Our Website</h1>
        <p>
          Welcome to E-Commerce World. Use the navigation above to browse our products
          or explore more.
        </p>
      </main>
    </>
  );
}
