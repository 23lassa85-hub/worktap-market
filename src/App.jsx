import { BrowserRouter, Route, Routes } from "react-router-dom";
import CabinetPage from "./views/CabinetPage";
import MarketPage from "./views/MarketPage";
import WelcomePage from "./views/WelcomePage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/profile" element={<CabinetPage />} />
        <Route path="/birja" element={<MarketPage />} />
        <Route path="/" index element={<WelcomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
