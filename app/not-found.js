import Link from "next/link";
import classes from "./page.module.css"

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Not Found</h1>
      <p>Unfortunately,we could not find the requested page or resource</p>
       <Link href="/" className={classes.backButton}>
          Back to Home
        </Link>
    </main>
  );
}
