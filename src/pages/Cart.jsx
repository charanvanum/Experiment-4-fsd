import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";

function Cart() {
  const { state, dispatch } = useContext(AppContext);

  const totalItems = useMemo(() => {
    return state.cart.length;
  }, [state.cart]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Cart Page</h2>
      <h3>Total Items: {totalItems}</h3>

      <button
        onClick={() =>
          dispatch({ type: "ADD_TO_CART", payload: "Item" })
        }
      >
        Add Item
      </button>
    </div>
  );
}

export default Cart;