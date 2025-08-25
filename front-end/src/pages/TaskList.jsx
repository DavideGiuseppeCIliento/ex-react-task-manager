import { useContext } from "react";
import { ApiContext } from "../context/contextAPI";
import { memo } from "react";
import TaskRow from "../components/TaskRow";

function TaskList() {
  const { posts, loading } = useContext(ApiContext); // Leggo i dati dal context
  if (loading) return <p>Caricamento...</p>;

  return (
    <div className="container py-5">
      <div className="row ">
        <div className="col d-flex justify-content-center">
          {/* TABELLA TASKS */}
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Nome</th>
                <th>Stato</th>
                <th>Data Creazione</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <TaskRow
                    title={post.title}
                    status={post.status}
                    createdAt={post.createdAt}
                    id={post.id}
                  />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default memo(TaskList);
