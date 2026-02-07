import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { addUpdate } from "../controllers/promiseController";

export default function PromiseUpdateForm() {
  const { id } = useParams();
  const [detail, setDetail] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    const result = addUpdate(Number(id), detail);

    if (!result.success) {
      alert(result.message);
      return;
    }

    navigate(`/promise/${id}`);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>เพิ่มความคืบหน้า</h2>

      <form
        onSubmit={submit}
        style={{
          maxWidth: "500px",
          background: "#f9f9f9",
          padding: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      >
        <textarea
          value={detail}
          onChange={e => setDetail(e.target.value)}
          required
          style={{
            width: "100%",
            height: "100px",
            marginBottom: "10px"
          }}
        />

        <button
          style={{
            padding: "8px 15px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px"
          }}
        >
          บันทึก
        </button>
      </form>
    </div>
  );
}
