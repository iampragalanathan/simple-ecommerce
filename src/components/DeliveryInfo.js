import React from "react";

function DeliveryInfo() {
  return (
    <section className="section bg-light" id="delivery">
      <div className="container text-center">
        <h2>🚚 Fast & Reliable Delivery</h2>
        <p className="lead">
          We deliver across India within 2–5 business days.
        </p>
        <img
          src="/images/products/delivery.jpg"
          alt="Delivery Service"
          className="img-fluid rounded mt-3"
        />
      </div>
    </section>
  );
}

export default DeliveryInfo;
