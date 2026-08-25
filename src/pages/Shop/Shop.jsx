import { useContext } from "react";
import Form from "../../components/Form/Form";
import CardItem from "../../components/CardItem/CardItem";
import styles from "./Shop.module.css";

const Shop = () => {
  return (
    <div className={styles.container}>
      <h1>Shop</h1>
      <Form />
    </div>
  );
};

export default Shop;
