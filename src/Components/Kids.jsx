import React, { useState } from 'react';
import { FaHeart, FaShoppingCart, FaSearch, FaStar, FaFilter } from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import Footer from './Footer';

function Kids() {
  const [wishlist, setWishlist] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const [products] = useState({
    featured: [
      {
        id: 1,
        url: "https://plus.unsplash.com/premium_photo-1681841082206-bfd85bc62a12?q=80&w=1980&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Kids Summer Collection",
        subtitle: "Lightweight fabrics for happy little explorers"
      },
      {
        id: 2,
        url: "https://plus.unsplash.com/premium_photo-1681841185603-52431b60000e?q=80&w=2002&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Back to School",
        subtitle: "Smart styles for the classroom"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        title: "Party Wear",
        subtitle: "Celebration outfits for special occasions"
      }
    ],
    categories: {
      "Trending Now": [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1697467037052-5bfd0eafe271?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNob3BwaW5nJTIwVHJlbmRpbmclMjBOb3d8ZW58MHx8MHx8fDA%3D",
          tag: "Casual",
          brand: "H&M Kids",
          price: "₹499",
          discount: "20% OFF",
          rating: 4.2,
          description: "Comfortable cotton t-shirts for everyday wear"
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1701852965474-35ad0d54a0b4?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          tag: "Formal",
          brand: "Allen Solly Junior",
          price: "₹999",
          discount: "30% OFF",
          rating: 4.5,
          description: "Smart shirts and trousers for special occasions"
        },
        {
          id: 3,
          url: "https://images.unsplash.com/photo-1674652787077-bb44549a9edb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHNob3BwaW5nJTIwVHJlbmRpbmclMjBOb3d8ZW58MHx8MHx8fDA%3D",
          tag: "Party",
          brand: "Gini & Jony",
          price: "₹1,299",
          discount: "25% OFF",
          rating: 4.3,
          description: "Sparkly dresses and fancy outfits for celebrations"
        },
        {
          id: 4,
          url: "https://images.unsplash.com/photo-1647083237445-b689d7b5efce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fHNob3BwaW5nJTIwVHJlbmRpbmclMjBOb3d8ZW58MHx8MHx8fDA%3D",
          tag: "Activewear",
          brand: "Nike Kids",
          price: "₹1,599",
          discount: "15% OFF",
          rating: 4.7,
          description: "Breathable sportswear for active kids"
        }
      ],
      "New Arrivals": [
        {
          id: 5,
          url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Summer",
          brand: "Zara Kids",
          price: "₹799",
          discount: "40% OFF",
          rating: 4.1,
          description: "Lightweight clothes perfect for hot weather"
        },
        {
          id: 6,
          url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Ethnic",
          brand: "Biba Kids",
          price: "₹1,499",
          discount: "35% OFF",
          rating: 4.4,
          description: "Traditional Indian wear for festivals"
        },
        {
          id: 7,
          url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Jeans",
          brand: "Levi's Kids",
          price: "₹1,199",
          discount: "20% OFF",
          rating: 4.6,
          description: "Durable denim for rough and tumble play"
        },
        {
          id: 8,
          url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Accessories",
          brand: "Carter's",
          price: "₹399",
          discount: "50% OFF",
          rating: 4.8,
          description: "Hats, socks and other essential accessories"
        }
      ],
      "Winter Specials": [
        {
          id: 9,
          url: "https://images.unsplash.com/photo-1632754067694-b7594fcc1509?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fFdpbnRlciUyMFNwZWNpYWxzJTIwY2xvdGhhfGVufDB8fDB8fHww",
          tag: "Jackets",
          brand: "Gap Kids",
          price: "₹1,899",
          discount: "30% OFF",
          rating: 4.5,
          description: "Warm winter jackets for cold days"
        },
        {
          id: 10,
          url: "https://images.unsplash.com/photo-1670041631141-8c48f97dd52e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
          tag: "Sweaters",
          brand: "United Colors",
          price: "₹999",
          discount: "25% OFF",
          rating: 4.3,
          description: "Cozy knitwear for chilly weather"
        },
        {
          id: 11,
          url: "https://plus.unsplash.com/premium_photo-1697183203336-81de3c7bdaa3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D",
          tag: "Thermals",
          brand: "Mothercare",
          price: "₹699",
          discount: "20% OFF",
          rating: 4.7,
          description: "Innerwear to keep kids warm"
        },
        {
          id: 12,
          url: "https://images.unsplash.com/photo-1643226354693-4dc63fdea906?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
          tag: "Footwear",
          brand: "Crocs",
          price: "₹1,099",
          discount: "15% OFF",
          rating: 4.2,
          description: "Comfy shoes for winter adventures"
        }
      ]
    },
    brands: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1632194978058-4f2f48bc68c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDU0fHx8ZW58MHx8fHx8",
        name: "H&M Kids"
      },
      {
        id: 2,
        url: "https://plus.unsplash.com/premium_photo-1732020535042-f6c3cf5b4131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
        name: "Zara Kids"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1643222611079-12b49c31a1de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIzfHx8ZW58MHx8fHx8",
        name: "Gini & Jony"
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1522574970870-277fba960e0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8",
        name: "Allen Solly Jr"
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1624913762531-6f38ef91339d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8",
        name: "Biba Kids"
      },
      {
        id: 6,
        url: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=140&q=80",
        name: "Nike Kids"
      },
     
    ],
    collections: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1708589794486-7767e6062c29?q=80&w=1958&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Kids Essentials",
        subtitle: "Up to 50% Off"
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1615420733091-6b320329987b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
        title: "Party Wear",
        subtitle: "30-70% Off"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        title: "Casual Wear",
        subtitle: "From ₹299"
      }
    ],
    topPicks: [
      {
        id: 1,
        url: "https://plus.unsplash.com/premium_photo-1664202526047-405824c633e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNob3BwaW5nfGVufDB8fDB8fHww",
        discount: "40% OFF"
      },
      {
        id: 2,
        url: "https://plus.unsplash.com/premium_photo-1683147746302-f5d920cede15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHNob3BwaW5nfGVufDB8fDB8fHww",
        discount: "50% OFF"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHNob3BwaW5nfGVufDB8fDB8fHww",
        discount: "30% OFF"
      },
      {
        id: 4,
        url: "https://plus.unsplash.com/premium_photo-1673977134085-a14d9a36b87e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHNob3BwaW5nfGVufDB8fDB8fHww",
        discount: "25% OFF"
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1555529771-122e5d9f2341?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fHNob3BwaW5nfGVufDB8fDB8fHww",
        discount: "35% OFF"
      },
      {
        id: 6,
        url: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        discount: "45% OFF"
      }
    ]
  });

  return (
    <div className="kids-fashion-page">
      {/* Hero Carousel */}
      <div className="main-banner mb-5">
        <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {products.featured.map((image, index) => (
              <div key={image.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <img src={image.url} className="d-block w-100" alt={image.title} />
                <div className="carousel-caption d-none d-md-block text-start">
                  <h2 className="display-5 fw-bold">{image.title}</h2>
                  <p className="lead">{image.subtitle}</p>
                  <button className="btn btn-light btn-lg">Shop Now</button>
                </div>
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Brand Strip */}
      <div className="brand-strip bg-light py-4 mb-5">
        <div className="container">
          <h4 className="text-center mb-4">Shop by Brands</h4>
          <div className="row g-3">
            {products.brands.map(brand => (
              <div key={brand.id} className="col-6 col-md-3 col-lg-2">
                <div className="card border-0 bg-white shadow-sm h-100">
                  <img 
                    src={brand.url} 
                    alt={brand.name} 
                    className="card-img-top p-3" 
                    style={{height: "120px", objectFit: "contain"}}
                  />
                  <div className="card-body p-2 text-center">
                    <p className="card-text small fw-bold mb-0">{brand.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Collections */}
      <div className="collections-section mb-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Featured Collections</h3>
            <a href="#" className="btn btn-link">View All <IoIosArrowForward /></a>
          </div>
          <div className="row g-4">
            {products.collections.map(collection => (
              <div key={collection.id} className="col-md-4">
                <div className="position-relative rounded overflow-hidden shadow-sm">
                  <img 
                    src={collection.url}
                    alt={collection.title}
                    className="img-fluid w-100"
                    style={{height: "300px", objectFit: "cover"}}
                  />
                  <div className="position-absolute bottom-0 start-0 p-4 text-white bg-dark bg-opacity-50 w-100">
                    <h4>{collection.title}</h4>
                    <p className="mb-0">{collection.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Picks */}
      <div className="top-picks mb-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Top Picks</h3>
            <a href="#" className="btn btn-link">View All <IoIosArrowForward /></a>
          </div>
          <div className="row g-3">
            {products.topPicks.map(item => (
              <div key={item.id} className="col-6 col-md-4 col-lg-2">
                <div className="card border-0 shadow-sm h-100">
                  <div className="badge bg-danger position-absolute top-0 start-0 m-2">{item.discount}</div>
                  <img 
                    src={item.url} 
                    alt={`Top Pick ${item.id}`} 
                    className="card-img-top"
                    style={{height: "200px", objectFit: "cover"}}
                  />
                  <div className="card-body p-2 text-center">
                    <button className="btn btn-dark btn-sm w-100">Shop Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Sections */}
      {Object.entries(products.categories).map(([category, items]) => (
        <div key={category} className="category-section mb-5">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="mb-0">{category}</h3>
              <a href="#" className="btn btn-link">View All <IoIosArrowForward /></a>
            </div>
            <div className="row g-4">
              {items.map(product => (
                <div key={product.id} className="col-md-3">
                  <div className="card h-100 border-0 shadow-sm product-card">
                    <div className="position-relative">
                      <img 
                        src={product.url} 
                        className="card-img-top" 
                        alt={`${product.brand} ${product.tag}`}
                        style={{height: "300px", objectFit: "cover"}}
                      />
                      <div className="card-img-overlay d-flex flex-column justify-content-between p-2">
                        <div className="d-flex justify-content-end">
                          <button 
                            className="btn btn-light btn-sm rounded-circle shadow-sm"
                            onClick={() => toggleWishlist(product.id)}
                          >
                            <FaHeart className={wishlist.includes(product.id) ? "text-danger" : "text-secondary"} />
                          </button>
                        </div>
                        <div className="d-flex justify-content-end">
                          <button className="btn btn-light btn-sm rounded-circle shadow-sm">
                            <FaShoppingCart className="text-secondary" />
                          </button>
                        </div>
                      </div>
                      <span className="badge bg-primary position-absolute top-0 start-0 m-2">
                        {product.tag}
                      </span>
                    </div>
                    <div className="card-body">
                      <h6 className="card-title mb-1">{product.brand}</h6>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <div>
                          <span className="text-dark fw-bold">{product.price}</span>
                          <span className="text-success ms-2">{product.discount}</span>
                        </div>
                        <div className="d-flex align-items-center">
                          <FaStar className="text-warning me-1" />
                          <small>{product.rating}</small>
                        </div>
                      </div>
                      <button className="btn btn-outline-dark w-100 btn-sm">Quick View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Newsletter Section */}
      <div className="newsletter-section bg-light py-5 mb-5">
        <div className="container text-center">
          <h2 className="mb-3">Stay Updated with Kids Fashion</h2>
          <p className="mb-4">Subscribe to our newsletter for exclusive kids collections and offers</p>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="input-group">
                <input type="email" className="form-control" placeholder="Your email address" />
                <button className="btn btn-dark" type="button">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Kids;