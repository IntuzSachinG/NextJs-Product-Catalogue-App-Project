import classes from "./page.module.css";

export default function HomePage() {
  return (
    <div className={classes.body}>
    <main className={classes.main}>
      <h1>Welcome to Your Dream World</h1>
      <p>
        Welcome to E-Commerce World. Use the navigation above to browse our
        products or explore more.
      </p>
    </main>
    </div>
  );
}
