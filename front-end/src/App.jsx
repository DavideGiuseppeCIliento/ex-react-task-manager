// # IMPORT ROUTER
import { BrowserRouter, Routes, Route } from "react-router-dom";

// # IMPORT  LAYOUT
import DefaultLayout from "./layout/DefaultLayout";

// # IMPORT PAGES
import HomePage from "./pages/HomePage";
import TaskList from "./pages/TaskList";
import AddList from "./pages/AddTask";
import TaskDetail from "./pages/TaskDetail";

// # IMPORT CONTEXT
import { ApiProvider } from "./context/contextAPI";

export default function App() {
  return (
    <>
      <ApiProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/tasklist" element={<TaskList />} />
              <Route path="/addlist" element={<AddList />} />
              <Route path="/task/:id" element={<TaskDetail />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ApiProvider>
    </>
  );
}
