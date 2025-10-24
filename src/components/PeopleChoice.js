import React from 'react';

function PeopleChoice() {
  return (
    <section className="section bg-light" id="people">
      <div className="container text-center">
        <h2>🌟 People’s Choice</h2>
        <p className="lead">Our community loves these picks!</p>
        <div className="row justify-content-center mt-4">
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <img src="/images/products/backpack.jpg" alt="Backpack" className="product-image mb-2" />
              <h5>Urban Backpack</h5>
              <p>Stylish, durable, and loved by over 2,000 customers!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PeopleChoice;