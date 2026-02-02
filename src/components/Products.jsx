import React from 'react';

const products = [
  {
    id: 1,
    name: "Enriched Vitality Cream",
    category: "SKIN CARE",
    price: "$19.00",
    oldPrice: "$25.00",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=400",
    badge: "-24%"
  },
  {
    id: 2,
    name: "Shield Protection Spray",
    category: "HYGIENE",
    price: "$30.00",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
    badge: "NEW"
  },
  {
    id: 3,
    name: "Perfecting Facial Oil",
    category: "SKIN CARE",
    price: "$20.00",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400",
    badge: ""
  },
  {
    id: 4,
    name: "Daily Oil Wash",
    category: "BODY CARE",
    price: "$12.00",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400",
    badge: ""
  }
];

const Products = () => {
  return (
    <section className="container my-5 py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Our Bestsellers</h2>
        <p className="text-muted">High-quality healthcare essentials curated for your well-being.</p>
      </div>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-lg-3 col-md-6" key={product.id}>
            <div className="product-card position-relative">
              {/* Image & Badge Container */}
              <div className="overflow-hidden mb-3 position-relative bg-light">
                {product.badge && (
                  <span className="badge bg-dark position-absolute top-0 start-0 m-3 z-1 rounded-0 p-2 px-3">
                    {product.badge}
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="img-fluid product-img transition-all duration-500 w-100" 
                />
                {/* Hover Icons (Quick View / Cart) */}
                <div className="hover-actions position-absolute bottom-0 start-0 w-100 d-flex justify-content-center pb-3 transition-all opacity-0">
                  <button className="btn btn-white bg-white shadow-sm mx-1 rounded-circle">
                    <i className="bi bi-cart3"></i>
                  </button>
                  <button className="btn btn-white bg-white shadow-sm mx-1 rounded-circle">
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <p className="text-muted small mb-1 tracking-widest">{product.category}</p>
                <h3 className="h6 fw-bold mb-2">{product.name}</h3>
                <div className="d-flex justify-content-center gap-2">
                  {product.oldPrice && <span className="text-muted text-decoration-line-through small">{product.oldPrice}</span>}
                  <span className="fw-semibold">{product.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;