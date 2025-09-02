// src/pages/OrderForm.jsx
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

export default function OrderForm() {
  const [menu, setMenu] = useState([]);
  const [categoryKey, setCategoryKey] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const [cart, setCart] = useState({});
  const [customerName, setCustomerName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [orderSent, setOrderSent] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://talabaty-ai.runasp.net/api/Menu")
      .then((res) => {
        const data = Array.isArray(res.data.data) ? res.data.data : res.data;
        const validData = data.filter(
          (item) => item.id && item.id > 0 && item.isAvailable !== false
        );
        setMenu(validData);
        if (validData.length > 0) setCategoryKey(validData[0].category);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(menu.map((item) => item.category))),
    [menu]
  );

  const menuByCategory = useMemo(() => {
    const grouped = {};
    menu.forEach((item) => {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });
    return grouped;
  }, [menu]);

  const items = menuByCategory[categoryKey] || [];
  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
  const paginated = items.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  function changeQty(item, delta) {
    if (!item.id || item.id <= 0 || item.isAvailable === false) return;
    setCart((prev) => {
      const curr = prev[item.id]?.qty || 0;
      const next = curr + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      } else {
        return { ...prev, [item.id]: { ...item, qty: next } };
      }
    });
  }

  const totalPrice = Object.values(cart).reduce(
    (s, e) => s + (e.price || 0) * (e.qty || 0),
    0
  );

  const handleSendOrder = () => {
    const validItems = Object.values(cart).map(({ id, name, price, qty }) => ({
      id,
      name,
      price,
      qty,
    }));

    if (validItems.length === 0) {
      alert("No valid items in the cart to send.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      customerName: customerName || "Unknown",
      tableNumber: Number(tableNumber) || 0,
      items: validItems,
      totalPrice,
      paymentConfirmed: false,
      orderStatus: "pending",
      kitchenStatus: null,
      deliveryStatus: null,
      createdAt: new Date().toISOString(),
      deliveryPersonNotified: false,
      waiterConfirmed: false,
    };

    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...storedOrders, newOrder]));

    setOrderSent(true);
    setLastOrder(newOrder);
    resetOrder();
    window.dispatchEvent(new Event("ordersUpdated"));
  };

  function resetOrder() {
    setCart({});
    setCustomerName("");
    setTableNumber("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 mt-14">
      {loading ? (
        <div className="text-center text-lg font-semibold">
          ⏳ Loading menu...
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* القائمة */}
          <div className="lg:w-2/3 bg-white rounded shadow p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategoryKey(cat);
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded font-medium ${
                    cat === categoryKey
                      ? "bg-yellow-400 text-black"
                      : "bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((it) => {
                const qty = cart[it.id]?.qty || 0;
                return (
                  <div
                    key={it.id}
                    className="border rounded overflow-hidden shadow-sm flex flex-col"
                  >
                    <img
                      src={it.imageUrl}
                      alt={it.name}
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col m-auto text-center">
                      <h3 className="font-semibold">{it.name}</h3>
                      <p className="text-yellow-600 font-semibold mt-1">
                        ${(it.price || 0).toFixed(2)}
                      </p>
                      <div className="mt-auto pt-4 flex items-center justify-center gap-2">
                        <button
                          onClick={() => changeQty(it, -1)}
                          disabled={qty === 0}
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${
                            qty === 0
                              ? "bg-gray-300"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                        >
                          -
                        </button>
                        <div className="min-w-[36px] text-center">{qty}</div>
                        <button
                          onClick={() => changeQty(it, 1)}
                          className="w-9 h-9 rounded-full bg-green-500 text-white hover:bg-green-600 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* الطلب */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            <div className="bg-white rounded shadow p-6 flex flex-col">
              <h2 className="text-xl font-bold mb-4">Your Order</h2>
              <input
                className="mb-2 border rounded p-2"
                placeholder="Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                className="mb-4 border rounded p-2"
                placeholder="Table Number"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
              />

              {Object.keys(cart).length === 0 ? (
                <p className="text-gray-500">No items selected yet.</p>
              ) : (
                <table className="w-full text-left border-collapse mb-4">
                  <thead>
                    <tr className="text-sm text-gray-600">
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.values(cart).map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.qty}</td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>${(item.price * item.qty).toFixed(2)}</td>
                      </tr>
                    ))}
                    <tr className="border-t font-semibold">
                      <td colSpan={3}>Total</td>
                      <td>${totalPrice.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              )}

              <div className="mt-4 flex gap-2">
                <button
                  onClick={handleSendOrder}
                  disabled={Object.keys(cart).length === 0}
                  className="flex-1 bg-yellow-400 text-black py-2 rounded disabled:opacity-50"
                >
                  Send Order
                </button>
                <button
                  onClick={resetOrder}
                  className="bg-gray-200 px-4 py-2 rounded"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* الفاتورة بعد الإرسال */}
            {orderSent && lastOrder && (
              <div className="bg-green-50 border-l-4 border-green-500 rounded shadow p-6 mt-4">
                <h2 className="text-lg font-bold mb-3 text-green-800 border-b pb-2">
                  ✅ Order Invoice
                </h2>
                <p>
                  <strong>Customer:</strong> {lastOrder.customerName}
                </p>
                <p>
                  <strong>Table:</strong> {lastOrder.tableNumber}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(lastOrder.createdAt).toLocaleString()}
                </p>
                <hr className="my-2" />
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-green-800 text-sm border-b">
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Unit</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lastOrder.items.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td>{item.name}</td>
                        <td>{item.qty}</td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>${(item.price * item.qty).toFixed(2)}</td>
                      </tr>
                    ))}
                    <tr className="font-semibold text-green-800">
                      <td colSpan={3}>Total</td>
                      <td>${lastOrder.totalPrice.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-3 text-red-600 font-semibold">
                  💰 Please pay the cashier to confirm your order.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
