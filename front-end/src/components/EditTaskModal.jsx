// src/components/EditTaskModal.jsx
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function EditTaskModal({ open, task, onClose, onSave }) {
  const [form, setForm] = useState({ title: "", description: "", status: "" });

  //   Carico i dati della task nel form
  useEffect(() => {
    if (task) {
      setForm({
        title: task.title ?? "",
        description: task.description ?? "",
        status: task.status ?? "",
      });
    }
  }, [task, open]);

  // --- Gestione INPUT
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  //   --- Gestione SUBMIT
  function handleSubmit(e) {
    e.preventDefault();
    onSave?.(form); // passo questa funzione dal genitore per le modifiche
  }

  if (!open) return null;

  return createPortal(
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Modifica la Task</h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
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
                    value={form.title}
                    onChange={handleChange}
                  />
                </div>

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
                    value={form.description}
                    onChange={handleChange}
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
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="">Seleziona lo stato</option>
                    <option value="To do">To do</option>
                    <option value="Doing">Doing</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                >
                  Annulla
                </button>
                <button type="submit" className="btn btn-primary">
                  Salva modifiche
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div className="modal-backdrop fade show"></div>
    </>,
    document.body
  );
}
