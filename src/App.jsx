import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Agenda from "./pages/Agenda";
import Pacientes from "./pages/Pacientes";
import Layout from "./components/Layout"; // Importando o nosso menu

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública (Login) fica solta, sem o menu lateral */}
        <Route path="/" element={<Login />} />

        {/* Rotas privadas ficam abraçadas pelo Layout */}
        <Route element={<Layout />}>
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/pacientes" element={<Pacientes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
