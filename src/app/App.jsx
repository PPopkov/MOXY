import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Header } from "../components/Header/Header";
import { HomePage } from "../pages/HomePage/HomePage";
import { WorkoutPage } from "../pages/WorkoutPage/WorkoutPage";
import { CalendarPage } from "../pages/CalendarPage/CalendarPage";
import { WorkoutDayPage } from "../pages/WorkoutDayPage/WorkoutDayPage";
import "./styles/global.css";
import { ProgressPage } from "../pages/ProgressPage/ProgressPage";

export default function App() {
  return (
    <>
      <Header />
      <Toaster position="bottom-center" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/muscle-groups/:date?" element={<WorkoutPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/workout/:date" element={<WorkoutDayPage />} />
        <Route path="progress" element={<ProgressPage />} />
      </Routes>
    </>
  );
}
