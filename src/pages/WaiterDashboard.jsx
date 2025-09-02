// src/pages/WaiterDashboard.jsx
import React, { useEffect, useState } from "react";

export default function WaiterDashboard() {
  const [orders, setOrders] = useState([]);
  //////////////////////////////////////////////////////////////////////
  useEffect(() => {
    const load = () => {
      const all = JSON.parse(localStorage.getItem("orders")) || [];
      // تظهر للقرصون فقط الطلبات التي أرسل الكاشير إشعارها
      setOrders(
        all.filter(
          (o) => o.orderStatus === "notified_waiter" && o.waiterNotified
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
  // القرصون يقبل ويبدأ التقديم
  function acceptAndServe(orderId) {
    const all = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = all.map((o) =>
      o.id === orderId
        ? {
            ...o,
            orderStatus: "accepted_by_waiter",
            waiterAccepted: true,
            deliveryStatus: "Accepted by waiter",
          }
        : o
    );
    saveAndBroadcast(updated);
  }
  //////////////////////////////////////////////////////////////////////
  // (اختياري) تأكيد التوصيل النهائي
  function markDelivered(orderId) {
    const all = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = all.map((o) =>
      o.id === orderId
        ? {
            ...o,
            orderStatus: "delivered",
            deliveryStatus: "Delivered",
          }
        : o
    );
    saveAndBroadcast(updated);
  }
  //////////////////////////////////////////////////////////////////////
  return (
    <div className="min-h-screen bg-green-50 p-6 pt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">Waiter Dashboard</h1>
      <div className="overflow-auto bg-white rounded-2xl shadow-lg p-6">
        {/* //////////////////////////////////////////////////////////// */}
        <table className="min-w-full text-center border-collapse">
          <thead>
            <tr className="bg-green-100 text-gray-700 text-sm uppercase">
              <th>Table</th>
              <th>Items</th>
              <th>Qty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          {/* //////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////// */}
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-gray-400">
                  No notified orders
                </td>
              </tr>
            )}

            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-green-50">
                <td className="px-4 py-2">{order.tableNumber}</td>
                <td className="px-4 py-2">
                  {order.items.map((i) => i.name).join(", ")}
                </td>
                <td className="px-4 py-2">
                  {order.items.map((i) => i.qty).join(", ")}
                </td>
                <td className="px-4 py-2">
                  {order.deliveryStatus || "Waiting waiter"}
                </td>
                <td className="px-4 py-2 flex gap-2 justify-center">
                  {order.orderStatus === "notified_waiter" && (
                    <button
                      onClick={() => acceptAndServe(order.id)}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-full"
                    >
                      Accept & Serve
                    </button>
                  )}
                  {order.orderStatus === "accepted_by_waiter" && (
                    <button
                      onClick={() => markDelivered(order.id)}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-full"
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>{" "}
          {/* //////////////////////////////////////////////////////////// */}
        </table>{" "}
        {/* //////////////////////////////////////////////////////////// */}
      </div>
    </div>
  );
}
