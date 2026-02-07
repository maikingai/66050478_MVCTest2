import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PromiseList from "./views/PromiseList";
import PromiseDetail from "./views/PromiseDetail";
import PromiseUpdateForm from "./views/PromiseUpdateForm";
import PoliticianPage from "./views/PoliticianPage";
import LoginPage from "./views/LoginPage";

// ตัวเช็กล็อคอิน
function RequireLogin({ children }) {
  const role = localStorage.getItem("role");
  return role ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* หน้าแรก → login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* หน้า Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* หน้าหลังบ้าน ต้อง login */}
        <Route
          path="/home"
          element={
            <RequireLogin>
              <PromiseList />
            </RequireLogin>
          }
        />

        <Route
          path="/promise/:id"
          element={
            <RequireLogin>
              <PromiseDetail />
            </RequireLogin>
          }
        />

        <Route
          path="/promise/:id/update"
          element={
            <RequireLogin>
              <PromiseUpdateForm />
            </RequireLogin>
          }
        />

        <Route
          path="/politicians"
          element={
            <RequireLogin>
              <PoliticianPage />
            </RequireLogin>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
