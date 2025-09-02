// src/context/OrdersContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  //////////////////////////////////////////////////////////////
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);
  //////////////////////////////////////////////////////////////
  const updateOrders = (newOrders) => {
    setOrders(newOrders);
    localStorage.setItem("orders", JSON.stringify(newOrders));
  };
  //////////////////////////////////////////////////////////////
  const updateOrder = (updatedOrder) => {
    const newOrders = orders.map((o) =>
      o.id === updatedOrder.id ? updatedOrder : o
    );
    updateOrders(newOrders);
  };
  //////////////////////////////////////////////////////////////
  return (
    <OrdersContext.Provider value={{ orders, updateOrders, updateOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}
