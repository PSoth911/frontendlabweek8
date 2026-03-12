import React, { useState } from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];



export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);
  
  

  const updateQuantity = (index, delta) => {
    const newOrders = orders.map((order, i) =>
      i === index
        ? { ...order, quantity: Math.max(0, order.quantity + delta) }
        : order
    );
    setOrders(newOrders);
  };
  const total = orders.reduce(
    (t,order)=>(t+(order.price*order.quantity)),0
  );
  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order,index)=>(
          <OrderCard key={index} data={order} update={(delta) => updateQuantity(index, delta)} ></OrderCard>
        ))}
        
      </div>

      <CheckoutButton total={total}></CheckoutButton>
    </>
  );
}
