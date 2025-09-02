// src/pages/KitchenDashboard.jsx
import React, { useEffect, useState } from "react";

export default function KitchenDashboard() {
  const [orders, setOrders] = useState([]);

  //////////////////////////////////////////////////////////////////////
  useEffect(() => {
    const load = () => {
      const all = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(
        all.filter(
          (o) => o.orderStatus === "in_kitchen" || o.orderStatus === "cooking"
        )
      );
    };
    load();
    window.addEventListener("ordersUpdated", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("ordersUpdated", load);
      window.removeEventListener("storage", load);
    };
  }, []);
  //////////////////////////////////////////////////////////////////////
  function saveAndBroadcast(updatedAll) {
    localStorage.setItem("orders", JSON.stringify(updatedAll));
    window.dispatchEvent(new Event("ordersUpdated"));
  }
  //////////////////////////////////////////////////////////////////////
  function startCooking(orderId) {
    const all = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = all.map((o) =>
      o.id === orderId
        ? { ...o, orderStatus: "cooking", kitchenStatus: "Cooking" }
        : o
    );
    saveAndBroadcast(updated);
  }
  //////////////////////////////////////////////////////////////////////
  function markReady(orderId) {
    const all = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = all.map((o) =>
      o.id === orderId
        ? { ...o, orderStatus: "ready", kitchenStatus: "Ready" }
        : o
    );
    saveAndBroadcast(updated);
  }
  //////////////////////////////////////////////////////////////////////
  return (
    <div className="min-h-screen bg-orange-50 p-6 pt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">Kitchen Dashboard</h1>
      <div className="overflow-auto bg-white rounded-2xl shadow-lg p-6">
        {/* ///////////////////////////////////////////////////////// */}
        <table className="min-w-full text-center border-collapse">
          <thead>
            <tr className="bg-orange-100 text-gray-700 text-sm uppercase">
              <th>Customer</th>
              <th>Table</th>
              <th>Items</th>
              <th>Qty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          {/* ///////////////////////////////////////////////////////// */}

          {/* ///////////////////////////////////////////////////////// */}

          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-gray-400">
                  No orders in kitchen
                </td>
              </tr>
            )}

            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-orange-50">
                <td className="px-4 py-2">{order.customerName}</td>
                <td className="px-4 py-2">{order.tableNumber}</td>
                <td className="px-4 py-2">
                  {order.items.map((i) => i.name).join(", ")}
                </td>
                <td className="px-4 py-2">
                  {order.items.map((i) => i.qty).join(", ")}
                </td>
                <td className="px-4 py-2">
                  {order.orderStatus === "in_kitchen" &&
                    (order.kitchenStatus || "Queued")}
                  {order.orderStatus === "cooking" && "Cooking"}
                </td>
                <td className="px-4 py-2 flex flex-col gap-2 items-center">
                  {order.orderStatus === "in_kitchen" && (
                    <button
                      onClick={() => startCooking(order.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded-full"
                    >
                      Start Cooking
                    </button>
                  )}
                  {order.orderStatus === "cooking" && (
                    <button
                      onClick={() => markReady(order.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded-full"
                    >
                      Mark Ready
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          {/* ///////////////////////////////////////////////////////// */}
        </table>
        {/* ///////////////////////////////////////////////////////// */}
      </div>
    </div>
  );
}
