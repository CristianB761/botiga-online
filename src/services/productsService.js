import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const fetchProducts = async () => {
  try {
    const productsCol = collection(db, "productos");
    const snapshot = await getDocs(productsCol);
    console.log("Documentos obtenidos:", snapshot.docs.map(doc => doc.data()));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error en fetchProducts:", error);
    throw error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const docRef = doc(db, "productos", id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
};
