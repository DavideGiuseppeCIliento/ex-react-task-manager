import { useEffect, useContext, useState } from "react";
import { ApiContext } from "../context/contextAPI";
import { memo } from "react";
import TaskRow from "../components/TaskRow";

function TaskList() {
  const { posts, loading } = useContext(ApiContext); // Leggo i dati dal context
  const [searchQuery, setSearchQuery] = useState("");
  const [postFiltered, setPostFiltered] = useState(posts);

  function handleInput(e) {
    const value = e.target.value;
    setSearchQuery(value);
    console.log(value);
  }

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setPostFiltered(posts);
    } else {
      setPostFiltered(
        posts.filter((t) => t.title.toLowerCase().includes(query))
      );
    }
  }, [posts, searchQuery]);

  if (loading) return <p>Caricamento...</p>;

  return (
    <>
      <div className="container pt-5 d-flex justify-content-center">
        <form>
          <input
            type="text"
            className="form-control "
            placeholder="Ricerca una Task"
            onChange={handleInput}
          />
        </form>
      </div>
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
                {postFiltered.map((post) => (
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
    </>
  );
}

export default memo(TaskList);
