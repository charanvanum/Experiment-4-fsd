import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
  const context = useContext(AppContext);
  console.log("Home context:", context);
  const state = context?.state || { theme: "light" };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: state.theme === "light" ? "white" : "black",
        color: state.theme === "light" ? "black" : "white",
        minHeight: "100vh"
      }}
    >
      <h1>Home Page Working ✅</h1>
      <p>This is my portfolio home page.</p>

      <ThemeToggle />

      <br />
      <br />

      <Link to="/cart">Go to Cart</Link>
    </div>
  );
}

export default Home;