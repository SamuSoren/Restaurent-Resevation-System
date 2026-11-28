import { NavLink } from "react-router-dom";
import styles from "./Header.module.css"; // Step 7: CSS Modules

const links = [
  ["/", "Home"],
  ["/reservations", "Reservations"],
  ["/tables", "Tables"],
  ["/new-reservation", "Book a Table"],
];

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.brand}>🍽️ La Tavola</h1>
      <nav className={styles.nav}>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
