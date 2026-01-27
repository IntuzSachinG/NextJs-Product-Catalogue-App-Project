import Link from "next/link";
import classes from "./main-footer.module.css";

export default function MainFooter() {
  return (
    <footer className={classes.footer}>
      <div className={classes.nav}>
        <Link href="/" className={classes.brand}>
          Product Catalog
        </Link>

        <ul className={classes.list}>
          <li>
            <Link href="/" className={classes.link}>
              Home
            </Link>
          </li>

          <li>
            <Link href="/about" className={classes.link}>
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className={classes.link}>
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className={classes.bottomBar}>
        @{new Date().getFullYear()} Product Catalog.All rights reserved
      </div>
    </footer>
  );
}
