import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../services/firebase";

export default function Pacientes() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [listaPacientes, setListaPacientes] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "pacientes"), orderBy("nome"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const pacientesTemp = [];
      querySnapshot.forEach((doc) => {
        pacientesTemp.push({ id: doc.id, ...doc.data() });
      });
      setListaPacientes(pacientesTemp);
    });
    return () => unsubscribe();
  }, []);

  const handleCadastrar = async (e) => {
    e.preventDefault();
    setMensagem("");

    try {
      await addDoc(collection(db, "pacientes"), {
        nome,
        telefone,
        cpf,
        dataCadastro: new Date().toISOString(),
      });
      setMensagem("Paciente cadastrado com sucesso!");
      setNome("");
      setTelefone("");
      setCpf("");
      setTimeout(() => setMensagem(""), 3000);
    } catch (error) {
      console.error(error);
      setMensagem("Erro ao cadastrar o paciente.");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", color: "#333" }}>
      <h2
        style={{
          borderBottom: "2px solid #e0e0e0",
          paddingBottom: "10px",
          marginBottom: "30px",
          color: "#2c3e50",
        }}
      >
        Gestão de Pacientes
      </h2>

      {/* Formulário de Cadastro */}
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          padding: "25px",
          borderRadius: "8px",
          marginBottom: "40px",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#555", fontSize: "16px" }}>
          Novo Cadastro
        </h3>
        <form
          onSubmit={handleCadastrar}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="text"
            placeholder="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={{
              padding: "10px",
              border: "1px solid #cccccc",
              borderRadius: "4px",
            }}
          />
          <div style={{ display: "flex", gap: "15px" }}>
            <input
              type="text"
              placeholder="Telefone (WhatsApp)"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
              style={{
                flex: 1,
                padding: "10px",
                border: "1px solid #cccccc",
                borderRadius: "4px",
              }}
            />
            <input
              type="text"
              placeholder="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              required
              style={{
                flex: 1,
                padding: "10px",
                border: "1px solid #cccccc",
                borderRadius: "4px",
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              padding: "12px",
              backgroundColor: "#0284c7",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: "10px",
            }}
          >
            Salvar Paciente
          </button>
        </form>
        {mensagem && (
          <p
            style={{ color: "#16a34a", fontWeight: "bold", marginTop: "15px" }}
          >
            {mensagem}
          </p>
        )}
      </div>

      {/* Lista de Pacientes Cadastrados */}
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          padding: "25px",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#555", fontSize: "16px" }}>
          Pacientes Cadastrados ({listaPacientes.length})
        </h3>
        {listaPacientes.length === 0 ? (
          <p style={{ color: "#888" }}>Nenhum paciente cadastrado ainda.</p>
        ) : (
          <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
            {listaPacientes.map((paciente) => (
              <li
                key={paciente.id}
                style={{
                  borderBottom: "1px solid #f0f0f0",
                  padding: "15px 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong style={{ color: "#333" }}>{paciente.nome}</strong>
                <span style={{ color: "#666", fontSize: "14px" }}>
                  {paciente.telefone}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
