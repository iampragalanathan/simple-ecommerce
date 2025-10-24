import React from 'react';

const recentItems = [
  { title: 'Smart Thermos', price: '$49.00', image: '/images/products/thermos.jpg' },
  { title: 'Eco Water Bottle', price: '$19.00', image: '/images/products/bottle.jpg' },
  { title: 'Bluetooth Speaker', price: '$79.00', image: '/images/products/speaker.jpg' },
];

function RecentProducts() {
  return (
    <section className="section bg-white" id="recent">
      <div className="container">
        <h2 className="text-center mb-4">🆕 Recently Added</h2>
        <div className="row g-4">
          {recentItems.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card product-card">
                <img src={item.image} alt={item.title} className="product-image" />
                <div className="card-body text-center">
                  <h5>{item.title}</h5>
                  <p>{item.price}</p>
                  <button className="btn btn-outline-dark">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecentProducts;