import { createContext, useState, useEffect } from "react";
import useTask from "../hooks/useTasks";

// 1️⃣ Creazione del Context
export const ApiContext = createContext();

// 2️⃣ Creazione del Provider
export const ApiProvider = ({ children }) => {
  // --- Acquisisco dati dall'hook

  // Recupero l'URL dall'.env
  const API_URL = import.meta.env.VITE_API_URL;
  const { posts, loading, addTask, removeTask, updateTask } = useTask(API_URL);

  return (
    // 3️⃣ Passaggio del valore tramite il Provider
    <ApiContext.Provider
      value={{ posts, loading, addTask, removeTask, updateTask }}
    >
      {children}
    </ApiContext.Provider>
  );
};
