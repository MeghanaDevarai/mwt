
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import PlaceOrder from "./components/PlaceOrder";
import TrackOrder from "./components/TrackOrder";
import OrderTable from "./components/OrderTable";

import ordersData from "./data";

function App() {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : ordersData;
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<PlaceOrder orders={orders} setOrders={setOrders} />} />
        <Route path="/track" element={<TrackOrder orders={orders} />} />
        <Route path="/orders" element={<OrderTable orders={orders} />} />
      </Routes>
    </>
  );
}

export default App;
