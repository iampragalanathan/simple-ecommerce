import React from 'react';

const featuredItems = [
  { title: 'Smartphone Pro Max', price: '₹79,999', image: '/images/products/mobile.jpg' },
  { title: 'Mountain Bike X1', price: '₹24,500', image: '/images/products/bike.jpg' },
  { title: 'Smart Washing Machine', price: '₹32,999', image: '/images/products/washing.jpg' },
  { title: 'Air Conditioner 1.5T', price: '₹41,000', image: '/images/products/ac.jpg' },
];

function OfferBanner() {
  const bannerStyle = {
    backgroundImage: `url('/images/products/banner.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    padding: '80px 20px',
    color: 'white',
    textAlign: 'center',
  };

  return (
    <section style={bannerStyle} id="offer">
      <div className="container">
        <h2 className="fw-bold mb-4">🔥 Festive Deals on Must-Have Products!</h2>
        <div className="row g-4 justify-content-center">
          {featuredItems.map((item, index) => (
            <div className="col-6 col-md-3" key={index}>
              <div className="card bg-light text-dark h-100">
                <img src={item.image} alt={item.title} className="product-image" />
                <div className="card-body text-center">
                  <h6>{item.title}</h6>
                  <p className="fw-bold">{item.price}</p>
                  <button className="btn btn-dark btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OfferBanner;