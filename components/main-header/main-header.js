import Link from "next/link";
import classes from "./main-header.module.css";


export default function MainHeader() {
  return (
    <>
      <header className={classes.header}>
        <nav className={classes.nav}>
          <ul>
            <li>
                <Link href="/">Home</Link>

              <Link href="/products">Browse Products</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
