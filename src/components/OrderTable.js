
import React from "react";

const OrderTable = ({ orders }) => (
  <div style={{ padding: "20px" }}>
    <h2>All Orders</h2>
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Product</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o, i) => (
          <tr key={i}>
            <td>{o.orderId}</td>
            <td>{o.productName}</td>
            <td>{o.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default OrderTable;
