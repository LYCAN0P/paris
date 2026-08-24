import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState({});
  const [open, setOpen] = useState(false);

  const add = (item) =>
    setItems((prev) => ({
      ...prev,
      [item.id]: { item, qty: (prev[item.id]?.qty || 0) + 1 },
    }));

  const remove = (id) =>
    setItems((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const setQty = (id, qty) => {
    if (qty <= 0) return remove(id);
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], qty } }));
  };

  const clear = () => setItems({});

  const value = useMemo(() => {
    const list = Object.values(items);
    return {
      items,
      list,
      count: list.reduce((a, c) => a + c.qty, 0),
      subtotal: list.reduce((a, c) => a + c.qty * c.item.price, 0),
      add,
      remove,
      setQty,
      clear,
      open,
      setOpen,
    };
  }, [items, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
