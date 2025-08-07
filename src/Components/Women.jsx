import React, { useState } from 'react';
import { FaHeart, FaShare, FaShoppingBag, FaSearch, FaStar } from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import Footer from './Footer';

function Women() {
  const [wishlist, setWishlist] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [cart, setCart] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const toggleCart = (product) => {
    if (cart.some(item => item.id === product.id)) {
      // Remove from cart
      setCart(cart.filter(item => item.id !== product.id));
      setSelectedItems(selectedItems.filter(id => id !== product.id));
    } else {
      // Add to cart
      setCart([...cart, product]);
      setSelectedItems([...selectedItems, product.id]);
    }
  };

  const [images] = useState({
    featured: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        title: "Workwear Essentials",
        subtitle: "Office-ready styles for the modern woman"
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1705356589949-aff81932058b?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Ethnic Collection",
        subtitle: "Traditional elegance redefined"
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1628998725463-dace90500a84?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Casual Comfort",
        subtitle: "Everyday styles made special"
      }
    ],
    categories: {
      "Trending Now": [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1618677603544-51162346e165?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          tag: "Casual",
          brand: "H&M",
          price: "₹899",
          rating: 4.2
        },
        {
          id: 2,
          url: "https://images.unsplash.com/photo-1618354691229-88d47f285158?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
          tag: "Ethnic",
          brand: "Biba",
          price: "₹1,499",
          rating: 4.5
        },
        {
          id: 3,
          url: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
          tag: "Formal",
          brand: "Van Heusen",
          price: "₹1,799",
          rating: 4.0
        },
        {
          id: 4,
          url: "https://images.unsplash.com/photo-1618354691490-0de58a2c4c93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ5fHx8ZW58MHx8fHx8",
          tag: "Party",
          brand: "Forever 21",
          price: "₹1,299",
          rating: 4.3
        }
      ],
      "New Arrivals": [
        {
          id: 5,
          url: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Activewear",
          brand: "Nike",
          price: "₹2,499",
          rating: 4.7
        },
        {
          id: 6,
          url: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Summer",
          brand: "Zara",
          price: "₹1,599",
          rating: 4.1
        },
        {
          id: 7,
          url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Kurta",
          brand: "W for Woman",
          price: "₹1,899",
          rating: 4.4
        },
        {
          id: 8,
          url: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
          tag: "Jeans",
          brand: "Levi's",
          price: "₹2,199",
          rating: 4.6
        }
      ],
      "Most Popular": [
        {
          id: 9,
          url: "https://plus.unsplash.com/premium_photo-1675186049409-f9f8f60ebb5e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
          tag: "Blazers",
          brand: "H&M",
          price: "₹2,999",
          rating: 4.8
        },
        {
          id: 10,
          url: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
          tag: "Sports",
          brand: "Adidas",
          price: "₹3,499",
          rating: 4.9
        },
        {
          id: 11,
          url: "https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNsb3RoaW5nfGVufDB8fDB8fHww",
          tag: "Tops",
          brand: "Mango",
          price: "₹999",
          rating: 4.0
        },
        {
          id: 12,
          url: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
          tag: "Sarees",
          brand: "Suta",
          price: "₹2,499",
          rating: 4.7
        }
      ]
    },
    deals: [
      {
        id: 13,
        url: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        title: "Sports Wear",
        discount: "50% OFF"
      },
      {
        id: 14,
        url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        title: "Casual Wear",
        discount: "40% OFF"
      },
      {
        id: 15,
        url: "https://images.unsplash.com/photo-1738057321088-b1e0075ce934?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fEV0aG5pYyUyMFdlYXJ8ZW58MHx8MHx8fDA%3D",
        title: "Ethnic Wear",
        discount: "30% OFF"
      },
      {
        id: 16,
        url: "https://images.unsplash.com/photo-1702221422338-ab6deb7caf89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fFBhcnR5JTIwV2VhcnxlbnwwfHwwfHx8MA%3D%3D",
        title: "Party Wear",
        discount: "25% OFF"
      }
    ],
    brands: [
      {
        id: 17,
        url: "https://plus.unsplash.com/premium_photo-1679056835084-7f21e64a3402?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
        name: "Biba"
      },
      {
        id: 18,
        url: "https://plus.unsplash.com/premium_photo-1677706575860-f78e44c6ae7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHd8ZW58MHx8MHx8fDA%3D",
        name: "W"
      },
      {
        id: 19,
        url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        name: "M&S"
      },
      {
        id: 20,
        url: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        name: "Veromodo"
      },
      {
        id: 21,
        url: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80",
        name: "H&M"
      }
    ]
  });

  return (
    <div className="women-fashion-page container-fluid">
      {/* Top Navigation */}
      <div className="top-nav bg-light py-2 border-bottom">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="categories">
            <button className={`btn ${activeTab === 'all' ? 'btn-dark' : 'btn-outline-dark'} btn-sm me-2`} 
              onClick={() => setActiveTab('all')}>
              All
            </button>
            <button className={`btn ${activeTab === 'ethnic' ? 'btn-dark' : 'btn-outline-dark'} btn-sm me-2`} 
              onClick={() => setActiveTab('ethnic')}>
              Ethnic
            </button>
            <button className={`btn ${activeTab === 'western' ? 'btn-dark' : 'btn-outline-dark'} btn-sm me-2`} 
              onClick={() => setActiveTab('western')}>
              Western
            </button>
            <button className={`btn ${activeTab === 'fusion' ? 'btn-dark' : 'btn-outline-dark'} btn-sm me-2`} 
              onClick={() => setActiveTab('fusion')}>
              Fusion
            </button>
          </div>
          <div className="search-bar">
            <div className="input-group">
              <input type="text" className="form-control form-control-sm" placeholder="Search for products..." />
              <button className="btn btn-outline-dark" type="button">
                <FaSearch />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="main-banner mb-5">
        <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {images.featured.map((image, index) => (
              <div key={image.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <img src={image.url} className="d-block w-100" alt={image.title} />
                <div className="carousel-caption d-none d-md-block text-start">
                  <h2 className="display-5 fw-bold">{image.title}</h2>
                  <p className="lead">{image.subtitle}</p>
                  <button
  className="btn btn-light btn-lg"
  onClick={() => window.open('https://www.myntra.com/women-kurtas-kurtis-suits', '_blank')}
>
  Shop Now
</button>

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

      {/* Deals Section */}
      <div className="deals-section mb-5 bg-light py-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Hot Deals <span className="text-danger">Today</span></h2>
            <a href="#" className="btn btn-link">View All <IoIosArrowForward /></a>
          </div>
          <div className="row g-3">
            {images.deals.map(deal => (
              <div key={deal.id} className="col-md-3">
                <div className="deal-card card h-100 border-0 shadow-sm">
                  <div className="badge bg-danger position-absolute top-0 start-0 m-2">{deal.discount}</div>
                  <img src={deal.url} className="card-img-top" alt={deal.title} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{deal.title}</h5>
                    <button className="btn btn-dark btn-sm">Shop Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Section */}
      <div className="brand-section mb-5">
        <div className="container">
          <h2 className="mb-4">Top Brands</h2>
          <div className="row g-3">
            {images.brands.map(brand => (
              <div key={brand.id} className="col">
                <div className="brand-card card h-100 border-0 text-center p-3">
                  <img src={brand.url} className="card-img-top" alt={brand.name} style={{height: "80px", objectFit: "contain"}} />
                  <div className="card-body p-0 pt-2">
                    <p className="card-text fw-bold">{brand.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categorized Sections */}
      {Object.entries(images.categories).map(([category, items]) => (
        <div key={category} className="category-section mb-5">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0">{category}</h2>
              <a href="https://unsplash.com/photos/a-close-up-of-a-statue-of-a-person-wearing-a-costume-t9v95JQsfyU" className="btn btn-link">View All <IoIosArrowForward /></a>
            </div>
            <div className="row g-4">
              {items.map((product) => (
                <div key={product.id} className="col-md-3">
                  <div className="product-card card h-100 border-0">
                    <div className="position-relative">
                      <img 
                        src={product.url} 
                        className="card-img-top" 
                        alt={`${category} ${product.id}`}
                        onClick={() => toggleCart(product)}
                        style={{ cursor: 'pointer' }}
                      />
                      <div className="card-img-overlay d-flex flex-column justify-content-between p-2">
                        <div className="d-flex justify-content-end">
                          <button 
                            className="btn btn-light btn-sm rounded-circle shadow-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                          >
                            <FaHeart className={wishlist.includes(product.id) ? "text-danger" : "text-secondary"} />
                          </button>
                        </div>
                        <div className="d-flex justify-content-end">
                          <button 
                            className="btn btn-light btn-sm rounded-circle shadow-sm me-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <FaShare className="text-secondary" />
                          </button>
                          <button 
                            className="btn btn-light btn-sm rounded-circle shadow-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCart(product);
                            }}
                          >
                            <FaShoppingBag className={selectedItems.includes(product.id) ? "text-success" : "text-secondary"} />
                          </button>
                        </div>
                      </div>
                      <span className="badge bg-primary position-absolute top-0 start-0 m-2">
                        {product.tag}
                      </span>
                      {selectedItems.includes(product.id) && (
                        <div className="position-absolute bottom-0 start-0 w-100 text-center p-2 bg-success text-white">
                          Added to Cart
                        </div>
                      )}
                    </div>
                    <div className="card-body">
                      <h6 className="card-title mb-1">{product.brand}</h6>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-dark fw-bold">{product.price}</span>
                        <div className="d-flex align-items-center">
                          <FaStar className="text-warning me-1" />
                          <small>{product.rating}</small>
                        </div>
                      </div>
                      <button 
                        className="btn btn-outline-dark w-100 btn-sm"
                        onClick={() => toggleCart(product)}
                      >
                        {selectedItems.includes(product.id) ? 'Remove from Cart' : 'Add to Cart'}
                      </button>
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
          <h2 className="mb-3">Get the Latest Trends First</h2>
          <p className="mb-4">Subscribe to our newsletter for exclusive offers and updates</p>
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

export default Women;