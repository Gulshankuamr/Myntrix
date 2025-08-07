import React from "react";
import { Button } from "@/Components/Button";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const dealOfTheDay = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=60",
    brand: "Levi's",
    category: "Casual Wear",
    price: 899,
    originalPrice: 1999
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop&q=60",
    brand: "Nike",
    category: "Sports Wear",
    price: 1299,
    originalPrice: 2499
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=60",
    brand: "H&M",
    category: "Casual Wear",
    price: 699,
    originalPrice: 1499
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&auto=format&fit=crop&q=60",
    brand: "Adidas",
    category: "Athletic Wear",
    price: 999,
    originalPrice: 2299
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=800&auto=format&fit=crop&q=60",
    brand: "Zara",
    category: "Fashion",
    price: 799,
    originalPrice: 1799
  }
];

[
  { name: "Amazon", image: "https://cdn.worldvectorlogo.com/logos/amazon-icon.svg" },
  { name: "Flipkart", image: "https://cdn.worldvectorlogo.com/logos/flipkart.svg" },
  { name: "Myntra", image: "https://cdn.worldvectorlogo.com/logos/myntra.svg" },
  { name: "Ajio", image: "https://cdn.freebiesupply.com/logos/large/2x/ajio-1-logo-png-transparent.png" },
  { name: "H&M", image: "https://cdn.worldvectorlogo.com/logos/h-m-1.svg" },
  { name: "Levi's", image: "https://cdn.worldvectorlogo.com/logos/levi-strauss-co.svg" }
]

const Offers = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <main className="container-fluid px-0">
        {/* Hero Banner */}
        <section className="position-relative w-100">
          <img
            src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=2940&auto=format&fit=crop"
            alt="Summer Sale"
            className="img-fluid w-100 h-300px h-md-400px h-lg-500px rounded-lg"
            style={{objectFit: 'cover'}}
          />
          <div className="position-absolute top-0 start-0 w-10 h-10 d-flex flex-column align-items-center justify-content-center  bg-opacity-30 text-white rounded-lg">
            <h1 className="text-3xl text-md-4xl text-lg-5xl fw-bold">SUMMER SALE</h1>
            <p className="mt-2 text-lg text-md-xl">Up to 70% Off | Shop Now</p>
           <Link to="/Login">
           <Button variant="light" className="mt-4 mt-md-5">
              SHOP NOW
            </Button>
           </Link>
          </div>
        </section>

        {/* Deal of the Day */}
        <section className="py-5 py-md-6">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4 mb-md-5">
              <h2 className="text-2xl fw-bold">DEAL OF THE DAY</h2>
              <Link to="/Men" className="text-sm text-primary fw-medium">
                VIEW ALL
              </Link>
            </div>
            <div className="row g-3 g-md-4">
              {dealOfTheDay.map((item) => (
                <div key={item.id} className="col-6 col-sm-4 col-lg">
                  <Link to="#" className="text-decoration-none">
                    <div className="overflow-hidden rounded">
                      <img
                        src={item.image}
                        alt={item.brand}
                        className="img-fluid w-100 h-200px h-md-250px object-fit-cover transition-transform duration-300 hover-scale-105"
                      />
                    </div>
                    <div className="mt-2">
                      <h3 className="fw-medium">{item.brand}</h3>
                      <p className="text-sm text-muted">{item.category}</p>
                      <div className="mt-1 d-flex align-items-center gap-2">
                        <span className="fw-medium">₹{item.price}</span>
                        <span className="text-sm text-muted text-decoration-line-through">₹{item.originalPrice}</span>
                        <span className="text-sm text-success">
                          {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Deals */}
        <section className="py-5 py-md-6 bg-light">
  <div className="container">
    <div className="d-flex justify-content-between align-items-center mb-4 mb-md-5">
      <h2 className="text-2xl fw-bold">BIGGEST DEALS ON TOP BRANDS</h2>
      <Link to="#" className="text-sm text-primary fw-medium">
        VIEW ALL
      </Link>
    </div>
    <div className="row g-4">
      {[
        { name: "Nike", discount: "50% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png" },
        { name: "Adidas", discount: "40% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png" },
        { name: "Apple", discount: "30% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Apple-Logo.png" },
        { name: "Samsung", discount: "35% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Samsung-Logo.png" },
        { name: "Puma", discount: "45% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png" },
        { name: "Zara", discount: "60% Off", image: "https://logos-world.net/wp-content/uploads/2020/04/Zara-Logo.png" }
      ].map((brand, index) => (
        <div key={index} className="col-6 col-md-4 col-lg-2">
          <Link to="#" className="text-decoration-none">
            <div className="bg-white p-3 rounded shadow-sm transition-all duration-300 hover-shadow">
              <img
                src={brand.image}
                alt={brand.name}
                className="img-fluid mx-auto d-block w-100 h-100px object-fit-contain"
              />
              <div className="mt-3 text-center">
                <h3 className="fw-medium">{brand.name}</h3>
                <p className="text-sm text-success">Min {brand.discount}</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* Categories Worth Checking */}
      
<section className="py-5 py-md-6">
  <div className="container">
    <div className="d-flex justify-content-between align-items-center mb-4 mb-md-5">
      <h2 className="text-2xl fw-bold">CATEGORIES WORTH CHECKING</h2>
      <Link to="#" className="text-sm text-primary fw-medium">
        VIEW ALL
      </Link>
    </div>
    <div className="row g-3 g-md-4">
      {[
        { 
          name: "Men", 
          discount: "Up to 60% Off",
          image: "https://images.unsplash.com/photo-1742564386354-adb1a9dd4654?q=80&w=2060&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        { 
          name: "Women", 
          discount: "Up to 70% Off",
          image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80"
        },
        { 
          name: "Kid's", 
          discount: "Up to 60% Off",
          image: "https://images.unsplash.com/photo-1707898538934-9f5a92b5aebe?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
        },
        { 
          name: "Home", 
          discount: "Up to 55% Off",
          image: "https://plus.unsplash.com/premium_photo-1682259448839-2ea3bc7f9e73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D"
        }
      ].map((category) => (
        <div key={category.name} className="col-6 col-md-3">
          <Link to="#" className="position-relative overflow-hidden rounded text-decoration-none d-block">
            <img
              src={category.image}
              alt={category.name}
              className="img-fluid w-100 h-200px h-md-300px object-fit-cover transition-transform duration-300 hover-scale-105"
              loading="lazy"
            />
            <div className="position-absolute bottom-0 start-0 w-100 h-100 d-flex align-items-end bg-gradient-to-top from-black from-opacity-70 p-3 p-md-4 text-white">
              <div>
                <h3 className="text-xl fw-bold">{category.name}</h3>
                <p className="text-sm">{category.discount}</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* Newsletter */}
        <section className="py-5 py-md-6 bg-light">
          <div className="container">
            <div className="mx-auto text-center" style={{maxWidth: '600px'}}>
              <h2 className="text-2xl fw-bold">SUBSCRIBE TO OUR NEWSLETTER</h2>
              <p className="mt-2 text-muted">Stay updated with the latest trends and exclusive offers</p>
              <div className="mt-4 d-flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="form-control rounded-0 rounded-start py-3"
                />
                <Button className="rounded-0 rounded-end">SUBSCRIBE</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
     <Footer/>
    </div>
  );
};

export default Offers;