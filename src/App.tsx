import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { UserList } from "./pages/UserList";
import { AddEditUser } from "./pages/AddEditUser";
import { UserDetails } from "./pages/UserDetails";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#121214",
          minHeight: "100vh",
          color: "#f3f4f6",
        }}
      >
        <header
          style={{
            padding: "15px 30px",
            backgroundColor: "#1e1e24",
            borderBottom: "1px solid #374151",
            marginBottom: "30px",
          }}
        >
          <nav style={{ display: "flex", gap: "25px" }}>
            <Link
              to="/users"
              style={{
                fontWeight: "600",
                textDecoration: "none",
                color: "#f3f4f6",
              }}
            >
              Dashboard
            </Link>
            <Link
              to="/add-user"
              style={{
                fontWeight: "600",
                textDecoration: "none",
                color: "#f3f4f6",
              }}
            >
              Add User
            </Link>
          </nav>
        </header>

        <main
          style={{ maxWidth: "800px", margin: "0 auto", padding: "0 20px" }}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/add-user" element={<AddEditUser />} />
            <Route path="/edit-user/:id" element={<AddEditUser />} />
            <Route path="/users/:id/edit" element={<AddEditUser />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
