import Link from "next/link";
import classes from "./page.module.css";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>
        Sorry, the page you are looking for does not exist or may have been moved.
      </p>
      <Link href="/" prefetch={false} className={classes.backButton}>
        Back to Home
      </Link>
    </main>
  );
}
