import { useState, useEffect } from "react";

export default function useTask(API_URL) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  function addTask() {}

  function removeTask() {}

  function updateTask() {}

  return { posts, loading, addTask, removeTask, updateTask };
}
