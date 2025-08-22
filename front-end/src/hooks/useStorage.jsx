import { useState } from "react";

export default function useStorage(itemkey, initialValue) {
  // --- SALVATAGGIO variabile di stato
  const [state, useState] = useState(() => {
    const prevState = localStorage.getItem("itemKey");
    if (prevState) {
      return prevState;
    } else {
      localStorage.setItem(itemkey, initialValue);
      return initialValue;
    }
  });

  // --- MODIFICA variabile di STATO

  const changeState = (newState) => {
    setState(newState);
    localStorage.setItem(itemkey, newState);
  };

  return [state, changeState];
}
