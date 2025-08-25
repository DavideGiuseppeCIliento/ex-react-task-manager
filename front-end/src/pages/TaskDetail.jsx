import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { ApiContext } from "../context/contextAPI";
import { NavLink } from "react-router-dom";

import EditTaskModal from "../components/EditTaskModal";

export default function TaskDetail() {
  const [isRemove, setIsRemove] = useState(false);

  //    Gestione Modale update
  const [isEditOpen, setIsEditOpen] = useState(false);

  const { id } = useParams(); // ID URL
  const { posts, removeTask, loading, updateTask } = useContext(ApiContext);

  const task = posts.find((t) => String(t.id) === id);

  // --- Funzione cancellazione
  async function handleRemove() {
    try {
      const res = await removeTask(id);
      setIsRemove(res);
    } catch (e) {
      console.error(e);
    }
  }

  //   --- Funzione Update
  async function handleSave(partial) {
    try {
      const res = await updateTask(id, partial);
      setIsEditOpen(false);
    } catch (e) {
      console.error(e);
    }
  }

  if (isRemove) {
    return (
      <div className="container py-5 min-vh-100 d-flex justify-content-center align-items-center">
        <div className="card" style={{ width: "18rem" }}>
          <div className="card-body">
            <h5 className="card-title">Elemento rimosso</h5>
            <NavLink to="/tasklist" className="btn btn-primary">
              Torna alla lista
            </NavLink>
          </div>
        </div>
      </div>
    );
  }

  if (loading) return <p className="container py-5">Caricamento…</p>;

  if (!task) return <p className="container py-5">Task non trovata</p>;

  return (
    <>
      <div className="container py-5 min-vh-100 d-flex justify-content-center align-items-center">
        <div className="card" style={{ width: "18rem" }}>
          <div className="card-body">
            <h5 className="card-title">{task.title}</h5>
            <h6 className="card-subtitle mb-2 text-body-secondary">
              {task.status}
            </h6>
            <p className="card-text">{task.description}</p>
            <div className="d-flex py-3">
              <button
                className="btn btn-primary m-1"
                onClick={() => setIsEditOpen(true)}
              >
                Update Task
              </button>
              <button className="btn btn-danger m-1" onClick={handleRemove}>
                Remove Task
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Il modal */}
      <EditTaskModal
        open={isEditOpen}
        task={task}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
