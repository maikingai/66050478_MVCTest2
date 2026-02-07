import db from "../data/database.json";

export default function PoliticianPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>รายชื่อนักการเมือง</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {db.politicians.map(p => (
          <li
            key={p.id}
            style={{
              padding: "10px",
              marginBottom: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              background: "#f9f9f9"
            }}
          >
            <b>{p.name}</b><br />
            พรรค: {p.party}
          </li>
        ))}
      </ul>
    </div>
  );
}

