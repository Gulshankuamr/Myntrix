import React from 'react';
import Footer from './Footer';


function Men() {
  return (
    <>
      <div className="container mt-5 container-fluid overflow-hidden text-center ">
        {/* Carousel Section */}
        <div className="row">
          <div className="col-12">
            <div
              id="carouselExampleAutoplaying"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="https://cdn.grabon.in/gograbon/images/web-images/uploads/1699354544156/myntra-coupons.jpg"
                    className="d-block w-100"
                    alt="Slide 1"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/84e85642054547.57bea3c1858d3.png"
                    className="d-block w-100"
                    alt="Slide 2"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://media.fashionnetwork.com/cdn-cgi/image/fit=contain,width=1000,height=1000/m/4e82/1564/0d39/6b36/2c9e/92c8/9f9b/be77/77de/a592/a592.jpeg"


                    className="d-block w-100"
                    alt="Slide 3"
                  />
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>

        {/* Placeholder Rows for Content row-2    Biggest Deals On Top Brands */}

        <h1 className='my-2'>Biggest Deals On Top Brands</h1>
        <section className=''>
          <div className="row mt-4" style={{ justifyItems: "center", justifyContent: "center", alignItems: "center" }}  >
            <div className="col-sm-3"  >
              <div className="card" style={{ width: "15rem" }}>
                <img src="https://images.unsplash.com/photo-1552810143-899ab18457ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEJpZ2dlc3QlMjBEZWFscyUyME9uJTIwVG9wJTIwQnJhbmRzJTIwZWNjb21lcnMlMjBzaG9wZXxlbnwwfHwwfHx8MA%3D%3D" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">

                    the card's content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Go somewhere
                  </a>                
                </div>
              </div>
            </div>
            <div className="col-sm-3">
              <div className="card" style={{ width: "15rem" }}>
                <img src="https://images.unsplash.com/photo-1708932228952-4a86a08bcfae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEJpZ2dlc3QlMjBEZWFscyUyME9uJTIwVG9wJTIwQnJhbmRzJTIwZWNjb21lcnMlMjBzaG9wZXxlbnwwfHwwfHx8MA%3D%3D" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">

                    the card's content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Go somewhere
                  </a>
                </div>
              </div>
            </div>
            <div className="col-sm-3">
              <div className="card" style={{ width: "15rem" }}>
                <img src="https://images.unsplash.com/photo-1623678320561-422983378636?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fEJpZ2dlc3QlMjBEZWFscyUyME9uJTIwVG9wJTIwQnJhbmRzfGVufDB8fDB8fHww" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">

                    the card's content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Go somewhere
                  </a>
                </div>
              </div>
            </div>
            <div className="col-sm-3">
              <div className="card" style={{ width: "15rem" }}>
                <img src="https://images.unsplash.com/photo-1592839930643-6bf5b1aee9de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fEJpZ2dlc3QlMjBEZWFscyUyME9uJTIwVG9wJTIwQnJhbmRzfGVufDB8fDB8fHww" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">

                    the card's content.
                  </p>
                  <a href="#" className="btn btn-primary">
                    Go somewhere
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="row mt-4">
  {/* Smartphone Card */}
  <div className="col-sm-3 mb-4">
    <div className="card shadow-sm" style={{ width: "15rem" }}>
      <img 
        src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnRwaG9uZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
        className="card-img-top p-2" 
        alt="Latest Smartphone" 
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h5 className="card-title">Premium Smartphone</h5>
        <p className="card-text text-muted">
          128GB Storage | 8GB RAM | 48MP Camera
        </p>
        <a href="/smartphones" className="btn btn-danger w-100">
          Shop Now
        </a>
      </div>
    </div>
  </div>

  {/* Running Shoes Card */}
  <div className="col-sm-3 mb-4">
    <div className="card shadow-sm" style={{ width: "15rem" }}>
      <img 
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cnVubmluZyUyMHNob2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" 
        className="card-img-top p-2" 
        alt="Running Shoes" 
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h5 className="card-title">Running Shoes</h5>
        <p className="card-text text-muted">
          Lightweight | Cushioned | Breathable
        </p>
       
        <button
  className="btn btn-success w-100"
  onClick={() => window.open('https://www.myntra.com/running-shoes?rawQuery=Running%20Shoes', '_blank')}
>
  Shop Now
</button>
      </div>
    </div>
  </div>

  {/* Wireless Headphones Card */}
  <div className="col-sm-3 mb-4">
    <div className="card shadow-sm" style={{ width: "15rem" }}>
      <img 
        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
        className="card-img-top p-2" 
        alt="Wireless Headphones" 
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h5 className="card-title">Wireless Headphones</h5>
        <p className="card-text text-muted">
          Noise Cancelling | 30hrs Battery | Bluetooth
        </p>
       
        <button
  className="btn btn-primary w-100"
  onClick={() => window.open(' https://www.myntra.com/wireless-headphones?rawQuery=Wireless%20Headphones', '_blank')}
>
Buy Now
</button>
        
      </div>
    </div>
  </div>

  {/* Smart Watch Card */}
  <div className="col-sm-3 mb-4">
    <div className="card shadow-sm" style={{ width: "15rem" }}>
      <img 
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
        className="card-img-top p-2" 
        alt="Smart Watch" 
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h5 className="card-title">Smart Watch</h5>
        <p className="card-text text-muted">
          Fitness Tracking | Heart Rate Monitor | Waterproof
        </p>
       
        <button
        className="btn btn-warning w-100 text-white mt-2"
        onClick={() => window.open('https://www.myntra.com/smart-watch?rawQuery=Smart%20Watch', '_blank')}
        >
            Explore
        </button>
      </div>
    </div>
  </div>
</div>



        {/* Categories To Bag row-3 */}

        <h1 className='my-2'>Categories To Bag</h1>
<div className="row mt-4">

  {/* Women's Fashion */}
  <div className="col-sm-3 mb-4">
    <a href="/womens-fashion" className="text-decoration-none">
      <div className="card border-0 hover-scale" style={{ width: "15rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tZW4lMjBmYXNoaW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top rounded-circle p-1" 
          alt="Women's Fashion" 
          style={{ height: "150px", objectFit: "cover" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Women's Fashion
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Men's Clothing */}
  <div className="col-sm-3 mb-4">
    <a href="/mens-clothing" className="text-decoration-none">
      <div className="card border-0 hover-scale" style={{ width: "15rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top rounded-circle p-1" 
          alt="Men's Clothing" 
          style={{ height: "150px", objectFit: "cover" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Men's Clothing
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Electronics */}
  <div className="col-sm-3 mb-4">
    <a href="/electronics" className="text-decoration-none">
      <div className="card border-0 hover-scale" style={{ width: "15rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top rounded-circle p-1" 
          alt="Electronics" 
          style={{ height: "150px", objectFit: "cover" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Electronics
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Home Decor */}
  <div className="col-sm-3 mb-4">
    <a href="/home-decor" className="text-decoration-none">
      <div className="card border-0 hover-scale" style={{ width: "15rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9tZSUyMGRlY29yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top rounded-circle p-1" 
          alt="Home Decor" 
          style={{ height: "150px", objectFit: "cover" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Home Decor
          </p>
        </div>
      </div>
    </a>
  </div>

</div>



        {/* Myntra Luxe row-4 */}
        <h1 className='my-4'>Myntra Luxe</h1>
<div className="row mt-4">
  
  {/* Gucci */}
  <div className="col-sm-2 mb-4">
    <a href="/gucci" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3VjY2l8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Gucci" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Gucci
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Louis Vuitton */}
  <div className="col-sm-2 mb-4">
    <a href="/louis-vuitton" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bG91aXMlMjB2dWl0dG9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Louis Vuitton" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Louis Vuitton
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Prada */}
  <div className="col-sm-2 mb-4">
    <a href="/prada" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1563170351-82e6d86403f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJhZGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Prada" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Prada
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Versace */}
  <div className="col-sm-2 mb-4">
    <a href="/versace" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVyc2FjZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Versace" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Versace
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Balenciaga */}
  <div className="col-sm-2 mb-4">
    <a href="/balenciaga" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1590152886546-1d0b719b24a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFsZW5jaWFnYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Balenciaga" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Balenciaga
          </p>
        </div>
      </div>
    </a>
  </div>

  {/* Burberry */}
  <div className="col-sm-2 mb-4">
    <a href="/burberry" className="text-decoration-none">
      <div className="card mx-2 border-0 hover-scale" style={{ width: "10rem" }}>
        <img 
          src="https://images.unsplash.com/photo-1563170351-82e6d86403f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVyYmVycnl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60" 
          className="card-img-top p-1" 
          alt="Burberry" 
          style={{ height: "150px", objectFit: "contain" }} 
        />
        <div className="card-body">
          <p className="card-text text-center fw-bold text-dark">
            Burberry
          </p>
        </div>
      </div>
    </a>
  </div>

</div>



        {/* Trending In Accessories row-5 */}
        <h1 className='my-4'>Trending In Indian Wear</h1>
        <div className="d-flex mt-4 gap-4 px-4">
          <img src="https://images.unsplash.com/photo-1664636404761-d3aa86169911?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8VHJlbmRpbmclMjBJbiUyMEluZGlhbiUyMFdlYXIlMjBndWxzaGFufGVufDB8fDB8fHww" alt="" />
          <img src="https://images.unsplash.com/photo-1656454805027-776af2bea231?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFRyZW5kaW5nJTIwSW4lMjBJbmRpYW4lMjBXZWFyJTIwZ3Vsc2hhbnxlbnwwfHwwfHx8MA%3D%3D" alt="" />

        </div>

        <h1 className='my-4'>Trending In Accessories</h1>
        <div className="d-flex mt-4 gap-4 px-4">
          <img
            src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Electronics"
            className="img-fluid rounded"
            style={{ width: "200px", height: "150px", objectFit: "cover" }}
          />
          <img
            src="https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Fashion Clothing"
            className="img-fluid rounded"
            style={{ width: "200px", height: "150px", objectFit: "cover" }}
          />
          <img
            src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZnVybml0dXJlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
            alt="Home Furniture"
            className="img-fluid rounded"
            style={{ width: "200px", height: "150px", objectFit: "cover" }}
          />
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="Food Items"
            className="img-fluid rounded"
            style={{ width: "200px", height: "150px", objectFit: "cover" }}
          />
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="Audio Accessories"
            className="img-fluid rounded"
            style={{ width: "200px", height: "150px", objectFit: "cover" }}
          />
        </div>



        <h1 className='my-4'>Trending In Indian Wear</h1>
        <div className="d-flex mt-4 gap-4 px-4">
          {/* Saree */}
          <img
            src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FyZWV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Traditional Silk Saree"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "300px", objectFit: "cover" }}
          />

          {/* Kurta Set */}
          <img
            src="https://images.unsplash.com/photo-1595341595379-cf0f2f6d9373?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a3VydGElMjBzZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Designer Kurta Set"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "300px", objectFit: "cover" }}
          />

          {/* Lehenga Choli */}
          <img
            src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bGVoZW5nYSUyMGNob2xpfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
            alt="Bridal Lehenga Choli"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "300px", objectFit: "cover" }}
          />

          {/* Sherwani */}
          <img
            src="https://images.unsplash.com/photo-1600184588650-edf4c7d6d0d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hlcndhbml8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Men's Sherwani"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "300px", objectFit: "cover" }}
          />

          {/* Indo-Western Dress */}
          <img
            src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kbyUyMHdlc3Rlcm4lMjBkcmVzc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="Indo-Western Dress"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "300px", objectFit: "cover" }}
          />
        </div>


        <h1 className='my-4'>Trending In Footwear</h1>
        <div className="d-flex mt-4 gap-4 px-4">
          {/* Sneakers */}
          <img
            src="https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dHJlbmRpbmclMjBzbmlja2Vyc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="Trending Sneakers"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "160px", objectFit: "cover" }}
          />

          {/* Running Shoes */}
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cnVubmluZyUyMHNob2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
            alt="Running Shoes"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "160px", objectFit: "cover" }}
          />

          {/* Casual Shoes */}
          <img
            src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2hvZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
            alt="Casual Shoes"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "160px", objectFit: "cover" }}
          />

          {/* Sports Shoes */}
          <img
            src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNwb3J0cyUyMHNob2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
            alt="Sports Shoes"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "160px", objectFit: "cover" }}
          />

          {/* Sandals */}
          <img
            src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FuZGFsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="Summer Sandals"
            className="img-fluid rounded shadow"
            style={{ width: "220px", height: "160px", objectFit: "cover" }}
          />
        </div>





        <div className="row mt-4">
          <div className="col-12">
            <h3>Additional Content 2</h3>
            <p>This is a placeholder for additional content.</p>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Men;
