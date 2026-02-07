import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  function login(role) {
    localStorage.setItem("role", role);
    navigate("/home");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #74ebd5, #9face6)"
      }}
    >
      <div
        style={{
          width: "320px",
          padding: "30px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          ระบบติดตามคำสัญญา
        </h2>

        <p style={{ marginBottom: "25px", color: "#555" }}>
          กรุณาเลือกประเภทผู้ใช้งาน
        </p>

        <button
          onClick={() => login("user")}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px",
            borderRadius: "6px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            fontSize: "15px",
            cursor: "pointer"
          }}
        >
          ผู้ใช้งานทั่วไป
        </button>

        <button
          onClick={() => login("admin")}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "6px",
            border: "none",
            background: "#28a745",
            color: "#fff",
            fontSize: "15px",
            cursor: "pointer"
          }}
        >
          ผู้ดูแลระบบ
        </button>

        <p style={{ marginTop: "20px", fontSize: "12px", color: "#888" }}>
        </p>
      </div>
    </div>
  );
}
