import { useContext } from "react";
import { NavLink } from "react-router";
import styles from "./Navigation.module.css";

const Navigation = () => {
  return (
    <div className={styles.navigation}>
      <ul>
        <NavLink to="/">
          <li>Home</li>
        </NavLink>
        <NavLink to="/categories/games">
          <li>Games</li>
        </NavLink>
        <NavLink to="/categories/informatic">
          <li>Informatic</li>
        </NavLink>
        <NavLink to="/shop">
          <li>Shop</li>
        </NavLink>
      </ul>
    </div>
  );
};

export default Navigation;
