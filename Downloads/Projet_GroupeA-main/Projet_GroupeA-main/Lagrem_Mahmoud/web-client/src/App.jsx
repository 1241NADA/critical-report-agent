import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Mobility from "./pages/Mobility";
import AirQuality from "./pages/AirQuality";
import Traffic from "./pages/Traffic";
import Emergency from "./pages/Emergency";
import PlanRoute from "./pages/PlanRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mobility" element={<Mobility />} />
          <Route path="/air" element={<AirQuality />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/plan" element={<PlanRoute />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
