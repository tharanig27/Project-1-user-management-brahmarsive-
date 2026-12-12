import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import TrainerDashboard from "./pages/TrainerDashboard";
import Assignment from "./pages/Assignment";
function App() {
    return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<TrainerDashboard />} />
        <Route path="/assignment" element={<Assignment />} />
      </Routes>
    </BrowserRouter>
    );
}
export default App;
