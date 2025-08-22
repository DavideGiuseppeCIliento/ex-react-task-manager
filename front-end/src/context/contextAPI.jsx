import { createContext, useState, useEffect } from "react";

// 1️⃣ Creazione del Context
export const ApiContext = createContext();

// 2️⃣ Creazione del Provider
export const ApiProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Recupero l'URL dall'.env
  const API_URL = import.meta.env.VITE_API_URL;

  // Chiamata API quando il componente si monta
  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Errore nella richiesta API:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return (
    // 3️⃣ Passaggio del valore tramite il Provider
    <ApiContext.Provider value={{ posts, loading }}>
      {children}
    </ApiContext.Provider>
  );
};
