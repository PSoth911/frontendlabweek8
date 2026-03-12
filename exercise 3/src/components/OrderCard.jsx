import React from "react";

export default function OrderCard({data,update}) {
  return (
    <div className="order">
      <div>
        <h4>{data.product}</h4>
        <small>{data.price}$</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={()=>update(-1)}>-</div>
        <h4>{data.quantity}</h4>
        <div className="order-button" onClick={()=>update(1)}>+</div>
      </div>
    </div>
  );
}
