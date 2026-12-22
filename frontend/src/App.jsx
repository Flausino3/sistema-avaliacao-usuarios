import "./App.css";
import UserCard from "../features/users/components/UserCard";
import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("user");
  const [users, setUsers] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState("cadastro");

  useEffect(() => {
    if (abaAtiva !== "lista") return;
    async function loadUsers() {
      try {
        const response = await api.get("/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }

    loadUsers();
  }, [abaAtiva]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await api.post("/users", { name, email, type });

      setUsers((prev) => [...prev, response.data]);
      setName("");
      setEmail("");
      setType("user");
    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
    }
  }

  async function handleDelete(id) {
    try {
      const response = await api.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Erro ao remover usuário:", error);
    }
  }

  async function handleEdit(id) {
    const user = users.find((u) => u.id === id);
    if (!user) return;
    const newName = prompt("Novo nome:", user.name);
    if (newName === null) return;

    const newEmail = prompt("Novo email:", user.email);
    if (newEmail === null) return;

    const newType = prompt("Novo tipo:", user.type);
    if (newType === null) return;

    try {
      const response = await api.put(`/users/${id}`, {
        name: newName,
        email: newEmail,
      })
      setUsers((prev) => prev.map((item)=> (item.id===id ? response.data : item)));
      
    } catch (error) {
      console.error("Erro ao editar usuário:", error);
    }
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">Menu</h2>
        <nav className="sidebar-nav">
          <button
            className={abaAtiva === "cadastro" ? "active" : ""}
            onClick={() => setAbaAtiva("cadastro")}
          >
            Cadastrar usuário
          </button>
          <button
            className={abaAtiva === "lista" ? "active" : ""}
            onClick={() => setAbaAtiva("lista")}
          >
            Consultar usuários
          </button>
        </nav>
      </aside>

      <div className="app">
        {abaAtiva === "cadastro" && (
          <>
            <h1>Cadastro de usuários</h1>
            <h3>Preencha os dados para adicionar um novo usuário</h3>
            <form onSubmit={handleSubmit}>
              <input
                placeholder="Nome"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <input
                placeholder="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">Cadastrar</button>
            </form>
          </>
        )}

        {abaAtiva === "lista" && (
          <>
            <h1>Usuários cadastrados</h1>
            <h3>Visualize, edite ou exclua os usuários registrados</h3>
            <div className="user-list">
              {users.map((user) => (
                <UserCard key={user.id} user={user} onDelete={handleDelete} onEdit={handleEdit} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
