import Link from "next/link";
import NavLink from "./NavLink";
import classes from "./main-header.module.css";

export default function MainHeader() {
  return (
    <header className={classes.header}>
      <nav className={classes.nav}>
        <Link href="/" prefetch={false} className={classes.brand}>
          Product Catalog 
        </Link>

        <ul className={classes.list}>
          <li>
            <NavLink href="/">Home</NavLink>
          </li>
          <li>
            <NavLink href="/products">Browse Products</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
