import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";
import { ToastContainer, toast } from "react-toastify";

const initialState = {
  name: "",
  lastname: "",
  city: "",
};

const Form = () => {
  const [userValues, setUserValues] = useState(initialState);

  const onChange = (e) => {
    const { name, value } = e.target;
    setUserValues({ ...userValues, [name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const docRef = await addDoc(collection(db, "compras"), userValues);
      console.log("Document written with ID: ", docRef.id);
    } catch (error) {
      console.error("Error adding document: ", e);
    } finally {
      toast(
        `Thanks for your purchase ${userValues.name}! Your user id was created! `,
      );
    }
    setUserValues(initialState);
  };

  return (
    <div style={{ marginBottom: "40px" }}>
      <form onSubmit={onSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <input
            type="text"
            name="name"
            placeholder="name"
            value={userValues.name}
            onChange={onChange}
          />
          <input
            type="text"
            name="lastname"
            placeholder="lastname"
            value={userValues.lastname}
            onChange={onChange}
          />
          <input
            type="text"
            name="city"
            placeholder="city"
            value={userValues.city}
            onChange={onChange}
          />
        </div>
        <button type="submit">Buy</button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Form;
