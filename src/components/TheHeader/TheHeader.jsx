import { Container, Nav } from "react-bootstrap";
import { Link, NavLink } from "react-router";

import classes from "./TheHeader.module.css";

const navLinks = [
  { path: "/", name: "Home" },
  { path: "/cart", name: "Cart" },
  { path: "/product-details", name: "ProductDetails" },
  { path: "/login", name: "Login" },
  { path: "/register", name: "Register" },
  { path: "/category", name: "Category" },
  { path: "/admin", name: "Admin" },
];

export default function TheHeader() {
  return (
    <header className={classes.header}>
      <Container>
        <Nav>
          <ul className="nav-list">
            {navLinks.map(({ path, name }) => (
              <li key={path} className="nav-item">
                <NavLink to={path}>{name}</NavLink>
              </li>
            ))}
          </ul>
        </Nav>
      </Container>
    </header>
  );
}
