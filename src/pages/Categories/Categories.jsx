import { useState, useEffect } from "react";
import CardItem from "../../components/CardItem/CardItem";
import styles from "./Categories.module.css";
import { Link, useParams } from "react-router";
// firebase
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

const Categories = () => {
  const [items, setItems] = useState([]);
  const { category } = useParams();

  useEffect(() => {
    const fetchItemsByCategory = async () => {
      try {
        const q = query(
          collection(db, "items"),
          where("category", "==", category),
        );

        const querySnapshot = await getDocs(q);

        const itemsArray = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(itemsArray);
      } catch (error) {
        console.error("Error al traer los documentos: ", error);
      }
    };
    if (category) fetchItemsByCategory();
  }, [category]);

  return (
    <div style={{ marginTop: "20px" }}>
      <div className={styles.grid}>
        {items.map((item) => (
          <CardItem data={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
