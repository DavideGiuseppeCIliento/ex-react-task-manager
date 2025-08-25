import { useState, useRef, useContext } from "react";
import { ApiContext } from "../context/contextAPI";

const taskobj = {
  title: "",
  description: "",
  status: "",
  id: 0,
  createdAt: null,
};

export default function AddList() {
  const [titleTask, setTitleTask] = useState("");
  const [task, setTask] = useState(taskobj);
  const [errors, setErrors] = useState([]);
  console.log(task);

  //   Prendiamo la funzione di POST dell'oggetto
  const { addTask } = useContext(ApiContext);

  const descriptionRef = useRef(null);
  const statusRef = useRef(null);

  // --- GESTIONE TITLE
  function handleInput(e) {
    const { name, value } = e.target;
    // Svuoto errori mostrati a form
    if (name === "title") setErrors([]);

    setTitleTask(value);
  }

  //    --- GESTIONE SUBMIT FORM
  async function handleSubmit(e) {
    e.preventDefault();
    const descriptionTask = descriptionRef.current.value;
    const statusTask = statusRef.current.value;

    // ## Gestione errori titolo
    const newErrors = [];

    // Titolo vuoto
    if (titleTask.length === 0) {
      newErrors.push({
        name: "Title Error",
        description: "Il titolo è vuoto!",
      });
    } else {
      // Titolo caratteri speciali
      const titleRegex = /^[A-Za-z0-9 ]+$/;
      if (!titleRegex.test(titleTask)) {
        newErrors.push({
          name: "Title Error",
          description: "Il titolo non puù avere caratteri speciali!!",
        });
      }
    }

    // Carico gli errori nello stato e modifico il componente
    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);

    setTask({
      title: titleTask,
      description: descriptionTask,
      status: statusTask,
      createdAt: new Date(),
    });

    try {
      await addTask({
        title: titleTask,
        description: descriptionTask,
        status: statusTask,
      });
      setTitleTask("");
      descriptionRef.current.value = "";
      statusRef.current.value = "";
    } catch (err) {
      console.log("Problema nell'aggiunta della TAsk!", err);
    }
  }

  return (
    <>
      {/* TITOLO */}
      <div className="container py-5 text-center">
        <div className="row">
          <div className="col">
            <h1>Aggiungi una Task</h1>
          </div>
        </div>
      </div>

      {/* FORM TASK */}
      <div className="container mb-5 p-5 border">
        <div className="row">
          <div className="col">
            <form className="p-3 border rounded" onSubmit={handleSubmit}>
              {/* Nome del task */}
              <div className="mb-3">
                <label htmlFor="title" className="form-label">
                  Nome del task
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="form-control"
                  placeholder="Inserisci il titolo"
                  value={titleTask}
                  onChange={handleInput}
                />
              </div>

              {errors.length > 0 && (
                <div className="text-danger">
                  {errors.map((e, i) => (
                    <p key={i}>{e.description}</p>
                  ))}
                </div>
              )}

              {/* Descrizione */}
              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Descrizione
                </label>
                <textarea
                  id="description"
                  name="description"
                  className="form-control"
                  placeholder="Inserisci la descrizione"
                  rows="3"
                  ref={descriptionRef}
                ></textarea>
              </div>

              {/* Stato */}
              <div className="mb-3">
                <label htmlFor="status" className="form-label">
                  Stato
                </label>
                <select
                  id="status"
                  name="status"
                  className="form-select"
                  ref={statusRef}
                >
                  <option value="">Seleziona lo stato</option>
                  <option value="To do">To do</option>
                  <option value="Doing">Doing</option>
                  <option value="Done">Done</option>
                </select>
              </div>

              {/* Pulsante */}
              <button type="submit" className="btn btn-primary">
                Salva
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
