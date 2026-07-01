import { useState, useEffect } from "react";
import { collection, addDoc, onSnapshot, query } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Agenda() {
  const [pacientes, setPacientes] = useState([]);
  const [consultas, setConsultas] = useState([]);
  const [pacienteId, setPacienteId] = useState("");
  const [data, setData] = useState("");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFim, setHoraFim] = useState("");
  const [procedimento, setProcedimento] = useState("");

  const HEADER_HEIGHT = 45;
  const ROW_HEIGHT = 35; // Aumentei um pouco para acomodar a fonte de 14px

  useEffect(() => {
    onSnapshot(query(collection(db, "pacientes")), (s) =>
      setPacientes(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    );
    onSnapshot(query(collection(db, "consultas")), (s) =>
      setConsultas(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    );
  }, []);

  const handleAgendar = async (e) => {
    e.preventDefault();
    if (!pacienteId || !data || !horaInicio || !horaFim)
      return alert("Preencha todos os campos!");
    const temConflito = consultas.some(
      (c) =>
        c.data === data && horaInicio < c.horaFim && horaFim > c.horaInicio,
    );
    if (temConflito) return alert("Horário ocupado!");
    const paciente = pacientes.find((p) => p.id === pacienteId);
    await addDoc(collection(db, "consultas"), {
      pacienteId,
      pacienteNome: paciente?.nome,
      data,
      horaInicio,
      horaFim,
      procedimento,
    });
    setProcedimento("");
  };

  const getSemana = () => {
    const hoje = new Date();
    const diff = hoje.getDay() === 0 ? -6 : 1 - hoje.getDay();
    const segunda = new Date(hoje);
    segunda.setDate(hoje.getDate() + diff);
    return [0, 1, 2, 3, 4, 5].map((i) => {
      let d = new Date(segunda);
      d.setDate(segunda.getDate() + i);
      return {
        nome: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"][i],
        dataStr: d.toISOString().split("T")[0],
        exibir: `${d.getDate()}/${d.getMonth() + 1}`,
      };
    });
  };

  const slots = [];
  for (let h = 8; h < 18; h++) {
    slots.push(
      `${h.toString().padStart(2, "0")}:00`,
      `${h.toString().padStart(2, "0")}:30`,
    );
  }

  return (
    // Base de 16px aplicada no container principal
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontSize: "16px",
      }}
    >
      {/* Formulário Fixo */}
      <div
        style={{
          height: "70px",
          padding: "10px",
          borderBottom: "1px solid #ccc",
          flexShrink: 0,
        }}
      >
        <form
          onSubmit={handleAgendar}
          style={{ display: "flex", gap: "10px", alignItems: "center" }}
        >
          <select
            onChange={(e) => setPacienteId(e.target.value)}
            style={{ flex: 2, padding: "8px", fontSize: "16px" }}
          >
            <option>Paciente...</option>
            {pacientes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>
          <input
            type="date"
            onChange={(e) => setData(e.target.value)}
            style={{ flex: 1, padding: "8px", fontSize: "16px" }}
          />
          <input
            type="time"
            onChange={(e) => setHoraInicio(e.target.value)}
            style={{ flex: 1, padding: "8px", fontSize: "16px" }}
          />
          <input
            type="time"
            onChange={(e) => setHoraFim(e.target.value)}
            style={{ flex: 1, padding: "8px", fontSize: "16px" }}
          />
          <input
            type="text"
            placeholder="Procedimento"
            onChange={(e) => setProcedimento(e.target.value)}
            style={{ flex: 1, padding: "8px", fontSize: "16px" }}
          />
          <button
            type="submit"
            style={{ padding: "8px 15px", fontSize: "16px" }}
          >
            Agendar
          </button>
        </form>
      </div>

      {/* Grid container */}
      <div
        style={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
          borderTop: "1px solid #ccc",
          alignItems: "flex-start",
        }}
      >
        {/* Coluna Horários */}
        <div
          style={{
            width: "80px",
            flexShrink: 0,
            borderRight: "1px solid #ccc",
            alignSelf: "flex-start",
          }}
        >
          <div
            style={{
              height: `${HEADER_HEIGHT}px`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "14px",
              background: "#f8f9fa",
              borderBottom: "1px solid #ccc",
            }}
          >
            HORÁRIO
          </div>
          {slots.map((s) => (
            <div
              key={s}
              style={{
                height: `${ROW_HEIGHT}px`,
                borderBottom: "1px solid #eee",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Colunas Dias */}
        {getSemana().map((dia) => (
          <div
            key={dia.dataStr}
            style={{
              flex: 1,
              borderRight: "1px solid #ccc",
              position: "relative",
              alignSelf: "flex-start",
            }}
          >
            <div
              style={{
                height: `${HEADER_HEIGHT}px`,
                textAlign: "center",
                background: "#f8f9fa",
                borderBottom: "1px solid #ccc",
                padding: "5px",
              }}
            >
              <div style={{ fontSize: "14px", fontWeight: "bold" }}>
                {dia.nome}
              </div>
              <div style={{ fontSize: "12px" }}>{dia.exibir}</div>
            </div>

            {/* Linhas de fundo */}
            {slots.map((slot) => (
              <div
                key={slot}
                style={{
                  height: `${ROW_HEIGHT}px`,
                  borderBottom: "1px solid #eee",
                }}
              ></div>
            ))}

            {/* Blocos de Consulta */}
            {consultas
              .filter((c) => c.data === dia.dataStr)
              .map((c) => {
                const [hI, mI] = c.horaInicio.split(":").map(Number);
                const [hF, mF] = c.horaFim.split(":").map(Number);
                const top = ((hI * 60 + mI - 480) / 30) * ROW_HEIGHT;
                const height =
                  ((hF * 60 + mF - (hI * 60 + mI)) / 30) * ROW_HEIGHT;

                return (
                  <div
                    key={c.id}
                    style={{
                      position: "absolute",
                      top: `${top + HEADER_HEIGHT}px`,
                      left: "2px",
                      width: "95%",
                      height: `${height - 1}px`,
                      background: "#0284c7",
                      color: "#fff",
                      fontSize: "13px",
                      padding: "4px",
                      zIndex: 10,
                    }}
                  >
                    {c.pacienteNome}
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}
