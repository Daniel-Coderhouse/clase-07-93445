import { useState, useEffect } from "react";
import CardItem from "../../components/CardItem/CardItem";
import styles from "./Home.module.css";
import { Link } from "react-router";
//firestore
import { collection, query, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

const Home = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    console.log("Hello");
    const fetchItems = async () => {
      try {
        const q = query(collection(db, "items"));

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
    fetchItems();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {items.map((item) => (
          <Link to={`/product/${item.id}`} key={item.id}>
            <CardItem data={item} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
