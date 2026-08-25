import React from "react";
import styles from "./CardItem.module.css";

const CardItem = ({ data, children }) => {
  return (
    <div className={styles.card}>
      <p>Title: {data?.title}</p>
      <p>Price: ${data?.price}</p>
      <p>Stock: {data?.stock}</p>
      <img src={data?.img} alt={data?.title} width={100} />
      {children}
    </div>
  );
};

export default CardItem;
