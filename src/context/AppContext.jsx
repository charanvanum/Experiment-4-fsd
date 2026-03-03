import { createContext, useReducer } from "react";
import appReducer from "../reducer/appReducer";

const initialState = {
  theme: "light",
  cart: []
};

// provide a default value to avoid undefined during tests or missed provider
export const AppContext = createContext({
  state: initialState,
  dispatch: () => {}
});


export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};