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

  // # FUNZIONE ADD
  async function addTask(newTask) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(newTask),
    });

    let fromApi = {};

    if (!res.ok) throw new Error(`POST FALLITO: ${res.status}`);
    try {
      fromApi = await res.json(); // può essere {}, può avere solo id, ecc.
    } catch (_) {}

    // Merge ottimistico: garantisco i campi che la tabella si aspetta

    const created = {
      title: newTask.title ?? "",
      description: newTask.description ?? "",
      status: newTask.status ?? "",
      createdAt: new Date().toISOString(),
      ...fromApi, // se il server dà id o altri campi, sovrascrive/integra
    };
    setPosts((prev) => [created, ...prev]);
    return created;
  }

  // # FUNZIONE REMOVE
  async function removeTask(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error(`DELETE fallito: ${res.status}`);

      // Aggiorno lo stato
      setPosts((prev) => prev.filter((t) => String(t.id) !== String(id)));
      return true;
    } catch (err) {
      console.error("Errore nell'eliminazione:", err);
      return false;
    }
  }

  // # FUNZIONE UPDATE
  async function updateTask(id, partial) {
    const current = posts.find((t) => String(t.id) === String(id));
    const payload = { ...current, ...partial };

    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    setPosts((prev) =>
      prev.map((t) => (String(t.id) === String(id) ? payload : t))
    );
  }

  return { posts, loading, addTask, removeTask, updateTask };
}
