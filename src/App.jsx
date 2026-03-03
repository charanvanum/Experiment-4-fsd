import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/projects";
import Cart from "./pages/Cart";
import Reports from "./pages/Reports";

function App() {
  return (
    <>
      <h1 style={{color:'red'}}>App mounted</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;