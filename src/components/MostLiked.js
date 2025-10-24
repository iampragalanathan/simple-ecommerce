import React from 'react';

const likedProducts = [
  { title: 'Leather Wallet', price: '$59.00', image: '/images/products/wallet.jpg' },
  { title: 'Fitness Tracker', price: '$99.00', image: '/images/products/tracker.jpg' },
  { title: 'Noise Cancelling Earbuds', price: '$129.00', image: '/images/products/earbuds.jpg' },
];

function MostLiked() {
  return (
    <section className="section bg-white" id="liked">
      <div className="container">
        <h2 className="text-center mb-4">❤️ Most Liked Products</h2>
        <div className="row g-4">
          {likedProducts.map((item, index) => (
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

export default MostLiked;