import React from 'react';

const products = [
  { title: 'Minimalist Watch', price: '$129.00', image:'/images/products/watch.jpg' },
  { title: 'Urban Backpack', price: '$89.00', image: '/images/products/backpack.jpg' },
  { title: 'Wireless Headphones', price: '$149.00', image: '/images/products/headphone.jpg' },
  { title: 'Running Shoes', price: '$99.00', image: '/images/products/shoes.jpg' },
  { title: 'Sunglasses', price: '$59.00', image: '/images/products/sunglasses.jpg' },
  { title: 'Canvas Tote', price: '$39.00', image: '/images/products/tote.jpg' },
  { title: 'Men Combo', price: '$10.00', image: '/images/products/dress.jpg' },
  { title: 'Women Kurta', price: '$15.00', image: '/images/products/dress1.jpg' },
];

function FeaturedProducts() {
  return (
    <section className="section bg-white" id="products">
      <div className="container">
        <h2 className="text-center mb-4">Featured Products</h2>
        <div className="row g-4">
  {products.map((product, index) => (
    <div className="col-6 col-md-3" key={index}>
      <div className="card product-card h-100">
        <img src={product.image} alt={product.title} className="product-image" />
        <div className="card-body text-center">
          <h5>{product.title}</h5>
          <p>{product.price}</p>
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

export default FeaturedProducts;