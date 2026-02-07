import { Link } from "react-router-dom";
import { getAllPromises } from "../controllers/promiseController";

export default function PromiseList() {
  const promises = getAllPromises();

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>รายการคำสัญญา</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {promises.map(p => (
          <li
            key={p.id}
            style={{
              padding: "15px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              background: "#ffffff"
            }}
          >
            <b>{p.detail}</b><br />
            นักการเมือง: {p.politicianName} ({p.party})<br />
            สถานะ: <span style={{ color: "#007bff" }}>{p.status}</span><br />

            <Link
              to={`/promise/${p.id}`}
              style={{
                display: "inline-block",
                marginTop: "8px",
                textDecoration: "none",
                color: "white",
                background: "#28a745",
                padding: "6px 10px",
                borderRadius: "4px"
              }}
            >
              ดูรายละเอียด
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
