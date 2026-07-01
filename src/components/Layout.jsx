import { Link, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily: "sans-serif",
        backgroundColor: "#f8f9fa",
      }}
    >
      {/* Sidebar - Altura fixada em 100vh */}
      <div
        style={{
          width: "250px",
          backgroundColor: "#ffffff",
          borderRight: "1px solid #e0e0e0",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          height: "100vh",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#333",
            borderBottom: "1px solid #e0e0e0",
            paddingBottom: "15px",
            marginBottom: "30px",
          }}
        >
          SIGO
        </h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Link
            to="/agenda"
            style={{
              color: "#555",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            📅 Agenda
          </Link>
          <Link
            to="/pacientes"
            style={{
              color: "#555",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            👥 Pacientes
          </Link>
        </nav>

        {/* Botão posicionado mais acima */}
        <div style={{ marginTop: "40px" }}>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#ffffff",
              color: "#d9534f",
              border: "1px solid #d9534f",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sair do Sistema
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}
