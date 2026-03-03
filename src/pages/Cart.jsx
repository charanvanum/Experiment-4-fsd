import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../slices/cartSlice";
import { useMemo } from "react";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalItems = useMemo(() => {
    return items.length;
  }, [items]);

  return (
    <div>
      <h2>Cart Page</h2>

      <button onClick={() =>
        dispatch(addItem({ id: Date.now(), name: "Product" }))
      }>
        Add Item
      </button>

      <h3>Total Items: {totalItems}</h3>

      {items.map((item) => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => dispatch(removeItem(item.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;