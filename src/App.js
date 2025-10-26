import { Routes, Route, Link } from "react-router-dom";
import Addtask from "./addtask";
import Todo from "./todo";
import "./home.css";
export default function App() {
  return (
    <div className="homepage">
      <nav>
        <Link to="/">Home</Link>
        <Link to="addtask">Add task</Link>
        <Link to="todo">Todo List</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="addtask" element={<Addtask />} />
        <Route path="todo" element={<Todo />} />
      </Routes>
    </div>
  );
}
function Home() {
  return (
    <div style={{ marginTop: "50px" }}>
      <h2>Welcome to Task Manager</h2>
      <p>Select an option above to get started:</p>
    </div>
  );
}
