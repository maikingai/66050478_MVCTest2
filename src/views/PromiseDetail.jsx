import { useParams, Link } from "react-router-dom";
import { getPromiseDetail } from "../controllers/promiseController";

export default function PromiseDetail() {
  const { id } = useParams();
  const data = getPromiseDetail(Number(id));

  if (!data) return <p>ไม่พบข้อมูล</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{data.promise.detail}</h2>

      <div
        style={{
          padding: "10px",
          background: "#f1f1f1",
          borderRadius: "6px",
          marginBottom: "15px"
        }}
      >
        นักการเมือง: {data.politician.name}<br />
        พรรค: {data.politician.party}<br />
        สถานะ: <b>{data.promise.status}</b>
      </div>

      <h3>ความคืบหน้า</h3>
      <ul style={{ paddingLeft: "20px" }}>
        {data.updates.map((u, i) => (
          <li key={i}>
            {u.date} : {u.detail}
          </li>
        ))}
      </ul>

      <Link
        to={`/promise/${id}/update`}
        style={{
          display: "inline-block",
          marginTop: "15px",
          textDecoration: "none",
          color: "white",
          background: "#007bff",
          padding: "8px 12px",
          borderRadius: "4px"
        }}
      >
        เพิ่มการอัปเดต
      </Link>
    </div>
  );
}
