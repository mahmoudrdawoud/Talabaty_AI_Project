// src/pages/CashierDashboard.jsx
import React, { useEffect, useState } from "react";

export default function CashierDashboard() {
  const [orders, setOrders] = useState([]);
  const todayStr = new Date().toISOString().split("T")[0];
  const [filterDate, setFilterDate] = useState(todayStr);
  const currency = "$";

  ///////////////////////////////////////////////////////////////////
  useEffect(() => {
    const load = () => {
      const stored = JSON.parse(localStorage.getItem("orders")) || [];
      setOrders(stored);
    };
    load();
    const id = setInterval(load, 1000);
    window.addEventListener("ordersUpdated", load);
    window.addEventListener("storage", load);
    return () => {
      clearInterval(id);
      window.removeEventListener("ordersUpdated", load);
      window.removeEventListener("storage", load);
    };
  }, []);
  ///////////////////////////////////////////////////////////////////

  ///////////////////////////////////////////////////////////////////
  function saveAndBroadcast(updatedAll) {
    localStorage.setItem("orders", JSON.stringify(updatedAll));
    setOrders(updatedAll);
    window.dispatchEvent(new Event("ordersUpdated"));
  }
  ///////////////////////////////////////////////////////////////////
  function updateOrder(orderId, patch) {
    const all = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = all.map((o) => (o.id === orderId ? { ...o, ...patch } : o));
    saveAndBroadcast(updated);
  }
  ///////////////////////////////////////////////////////////////////
  // تأكيد الدفع: pending -> paid
  function confirmPayment(orderId) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    if (order.paymentConfirmed) return;
    updateOrder(orderId, { paymentConfirmed: true, orderStatus: "paid" });
  }
  ///////////////////////////////////////////////////////////////////
  // إرسال للمطبخ: paid -> in_kitchen (لا نضع Ready هنا أبداً)
  function sendToKitchen(orderId) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    if (!order.paymentConfirmed) return; // لازم الدفع
    updateOrder(orderId, {
      orderStatus: "in_kitchen",
      kitchenStatus: "Queued",
    });
  }
  ///////////////////////////////////////////////////////////////////
  // إرسال إشعار للقرصون بعد Ready فقط
  function notifyWaiter(orderId) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    if (order.orderStatus !== "ready") return; // نتأكد جاهز فعلاً من المطبخ
    updateOrder(orderId, {
      waiterNotified: true,
      orderStatus: "notified_waiter",
      deliveryStatus: "Waiting waiter",
    });
  }
  ///////////////////////////////////////////////////////////////////
  const filteredOrders = orders.filter((order) => {
    if (!filterDate) return true;
    const orderDateStr = new Date(order.createdAt || Date.now())
      .toISOString()
      .split("T")[0];
    return orderDateStr === filterDate;
  });
  ///////////////////////////////////////////////////////////////////
  function totalPrice(items = []) {
    return items
      .reduce((s, i) => s + (i.price || 0) * (i.qty || 0), 0)
      .toFixed(2);
  }
  ///////////////////////////////////////////////////////////////////
  return (
    <div className="min-h-screen bg-yellow-50 p-6 pt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">Cashier Dashboard</h1>

      {/* /////////////////////////////////////////////////////////////// */}
      <div className="mb-4 flex justify-center items-center gap-4">
        <label>Filter by Date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border rounded px-3 py-1"
        />
      </div>
      {/* /////////////////////////////////////////////////////////////// */}

      <div className="overflow-hidden bg-white rounded-2xl shadow-lg p-6">
        {/* /////////////////////////////////////////////////////////////// */}
        <div className="max-h-[600px] overflow-y-auto">
          <table className="text-center min-w-full border-collapse">
            {/* /////////////////////////////////////////////////////////////// */}
            <thead className="sticky top-0 bg-yellow-100 z-10">
              <tr className="text-gray-700 text-sm uppercase">
                <th>Customer</th>
                <th>Table</th>
                <th>Items</th>
                <th>Qty</th>
                <th>Price ({currency})</th>
                <th>Payment</th>
                <th>Kitchen</th>
                <th>Waiter</th>
                <th>Actions</th>
              </tr>
            </thead>
            {/* /////////////////////////////////////////////////////////////// */}

            {/* /////////////////////////////////////////////////////////////// */}
            <tbody>
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-gray-400">
                    No orders for this date
                  </td>
                </tr>
              )}

              {filteredOrders.map((order) => {
                const items = order.items || [];
                return (
                  <tr
                    key={order.id}
                    className="border-b hover:bg-yellow-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      {order.customerName || "Unknown"}
                    </td>
                    <td className="px-6 py-4">{order.tableNumber || "-"}</td>
                    <td className="px-6 py-4">
                      {items.map((i) => i.name).join(", ")}
                    </td>
                    <td className="px-6 py-4">
                      {items.map((i) => i.qty).join(", ")}
                    </td>
                    <td className="px-6 py-4">{totalPrice(items)}</td>

                    {/* الدفع */}
                    <td className="px-6 py-4">
                      {order.paymentConfirmed ? (
                        <span className="bg-green-200 px-3 py-1 rounded-full">
                          Paid
                        </span>
                      ) : (
                        <button
                          onClick={() => confirmPayment(order.id)}
                          className="bg-green-500 px-4 py-1 rounded-full text-white"
                        >
                          Confirm
                        </button>
                      )}
                    </td>
                    {/* /////////////////////////////////////////////////////////////// */}

                    {/* حالة المطبخ */}
                    <td className="px-6 py-4">
                      {order.orderStatus === "in_kitchen" &&
                        (order.kitchenStatus || "Queued")}
                      {order.orderStatus === "cooking" && "Cooking"}
                      {order.orderStatus === "ready" && "Ready"}
                      {order.orderStatus === "paid" && "Waiting to send"}
                      {order.orderStatus === "pending" && "Pending"}
                    </td>
                    {/* /////////////////////////////////////////////////////////////// */}

                    {/* حالة القرصون */}
                    <td className="px-6 py-4">
                      {order.orderStatus === "notified_waiter" && "Notified"}
                      {order.orderStatus === "accepted_by_waiter" && "Accepted"}
                      {order.orderStatus === "delivered" && "Delivered"}
                      {(!order.orderStatus ||
                        [
                          "pending",
                          "paid",
                          "in_kitchen",
                          "cooking",
                          "ready",
                        ].includes(order.orderStatus)) &&
                        (order.waiterNotified ? "Notified" : "-")}
                    </td>
                    {/* /////////////////////////////////////////////////////////////// */}

                    {/* الأزرار حسب الحالة */}
                    <td className="px-6 py-4 flex flex-col gap-2 items-center">
                      {/* إرسال للمطبخ يظهر فقط بعد الدفع وحالة paid */}
                      {order.paymentConfirmed &&
                        order.orderStatus === "paid" && (
                          <button
                            onClick={() => sendToKitchen(order.id)}
                            className="bg-blue-500 px-4 py-1 rounded-full text-white hover:bg-blue-600"
                          >
                            Send to Kitchen
                          </button>
                        )}
                      {/* /////////////////////////////////////////////////////////////// */}

                      {/* إشعار القرصون يظهر فقط لما يصير Ready من المطبخ */}
                      {order.orderStatus === "ready" &&
                        !order.waiterNotified && (
                          <button
                            onClick={() => notifyWaiter(order.id)}
                            className="bg-indigo-500 px-4 py-1 rounded-full text-white hover:bg-indigo-600"
                          >
                            Notify Waiter
                          </button>
                        )}
                      {/* /////////////////////////////////////////////////////////////// */}

                      {/* للعرض: بعد قبول القرصون */}
                      {order.orderStatus === "accepted_by_waiter" && (
                        <span className="text-indigo-700 font-semibold">
                          Waiter accepted
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            {/* /////////////////////////////////////////////////////////////// */}
          </table>
        </div>
      </div>
    </div>
  );
}
