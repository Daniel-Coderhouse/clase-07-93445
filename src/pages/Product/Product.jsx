import { useState, useEffect } from "react";
import { useParams } from "react-router";
import CardItem from "../../components/CardItem/CardItem";
//firebase
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

const Product = () => {
  const { id } = useParams();
  const [item, setItem] = useState([]);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, "items", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Error fetching document: ", error);
      }
    };
    if (id) fetchItem();
  }, [id]);

  return (
    <div style={{ marginTop: "20px" }}>
      <CardItem data={item}>
        <p>Extra Info about the product</p>
      </CardItem>
    </div>
  );
};

export default Product;
