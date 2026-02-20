import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function ThemeToggle() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Theme: {state.theme}
      </button>
    </div>
  );
}

export default ThemeToggle;