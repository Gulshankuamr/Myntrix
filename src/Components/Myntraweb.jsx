import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Men from "./Men";
import { Button } from "@/Components/Button";
import Footer from "./Footer";
function Myntraweb() {
  return (
    <>
      <div className="container-fluad my-4 ">
        {/* Row 1 */}
        <div
          className="row mb-3  align-items-center"
          style={{ marginLeft: "80px", width: "50px" }}
        >
          <div className="col  ">
            <img
              src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JANUARY/28/FsMAaDFk_f9da781cb2634e80bfd24bf43468df58.jpg"
              alt=""
              style={{ width: "1100px" }}
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="row mb-3 overflow-hidden">
          <div
            id="carouselExampleSlidesOnly"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="2500"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/179e278f-77ee-44c2-bf39-9f00b0cd08e01658752429301-Handbags_Desk.jpg"
                  className="d-block w-100 img-fluid"
                  alt="Handbags"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/9be788ff-39a4-4214-99d0-fc97505aae5a1658752545685-USPA_Desk_Banner.jpg"
                  className="d-block w-100 img-fluid"
                  alt="USPA"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/4031994d-9092-4aa7-aea1-f52f2ae5194f1654006594976-Activewear_DK.jpg"
                  className="d-block w-100 img-fluid"
                  alt="Activewear"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/6/27/53b4daed-cd2c-4111-86c5-14f737eceb351656325318973-Handbags_Desk.jpg"
                  className="d-block w-100 img-fluid"
                  alt="Handbags"
                />
              </div>
            </div>
          </div>
        </div>


        {/* Row 3 */}
        <div className="row my-4 m-4">
          <h1>MEDAL WORTHY BRNDS TO BAG</h1>
        </div>
        <div className="row my-4 m-4">
          <section
            className="section-2 flex flex-wrap items-center justify-center conatainer-fluad"
            style={{ marginLeft: "20px", width: "1400px" }}
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1669688174622-0393f5c6baa2?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Shirts"
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
              alt="T-Shirts"
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1488161628813-04466f872be2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
              alt="Jeans"
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1527010154944-f2241763d806?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
              alt="Jackets"
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1556227151-799479f586bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
              alt="Shoes"
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1541495532687-d41ee8904943?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D"
              alt="Watches"
              style={{ width: "190px" }}
            />
          </section>
        </div>


        <div className="row mb-3"></div>
        {/* Row 4 */}
        <div className="row my-4 m-4">
          <h1>GRAND GLOBAL BRANDS</h1>
        </div>

        <div className="row my-4 m-4">
          <section
            className="section-2 flex flex-wrap items-center justify-center conatainer-fluad"
            style={{ marginLeft: "20px", width: "1400px" }}
          >
            <img
              src="https://images.unsplash.com/photo-1739501547124-669b89370d89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8R1JBTkQlMjBHTE9CQUwlMjBCUkFORFN8ZW58MHx8MHx8fDA%3D"
              alt=""
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1553096439-eae95ba978ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fEdSQU5EJTIwR0xPQkFMJTIwQlJBTkRTfGVufDB8fDB8fHww"
              alt=""
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1641938889319-3845d2fa2336?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEdSQU5EJTIwR0xPQkFMJTIwQlJBTkRTfGVufDB8fDB8fHww"
              alt=""
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGZpbmFuY2V8ZW58MHx8MHx8fDA%3D"
              alt=""
              style={{ width: "190px" }}
            />
            <img
              src="https://images.unsplash.com/photo-1607269910784-aafe40882991?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fGZpbmFuY2V8ZW58MHx8MHx8fDA%3D"
              alt=""
              style={{ width: "190px" }}
            />
            <img
              src="https://plus.unsplash.com/premium_photo-1678824564752-0dbccfa53670?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE3fHxmaW5hbmNlfGVufDB8fDB8fHww"
              alt=""
              style={{ width: "190px" }}
            />
          </section>
        </div>

        
        <div className="row mb-3"></div>
        {/* Row 5 */}
        <div className="row my-4 m-4">
          <h1>SHOP BY CATEGORY</h1>
        </div>
        <div className="container-fluad my-4 mx-4">
          {/* Row 1 */}
          <div className="row mb-3 image-grid">
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1683027301758-5a09c546a65a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U0hPUCUyMEJZJTIwQ0FURUdPUlklMjBpbmFkaW58ZW58MHx8MHx8fDA%3D"
                alt="Image 1"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1663791488883-a18110948ac0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U0hPUCUyMEJZJTIwQ0FURUdPUlklMjBpbmFkaW58ZW58MHx8MHx8fDA%3D"
                alt="Image 2"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1698604832436-0e7f2c89bf20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFNIT1AlMjBCWSUyMENBVEVHT1JZJTIwaW5hZGlufGVufDB8fDB8fHww"
                alt="Image 3"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1666961999032-0850777adcaf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFNIT1AlMjBCWSUyMENBVEVHT1JZJTIwaW5hZGlufGVufDB8fDB8fHww"
                alt="Image 4"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1677538041576-278ba56a9f7f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFNIT1AlMjBCWSUyMENBVEVHT1JZJTIwaW5hZGlufGVufDB8fDB8fHww"
                alt="Image 5"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1659614002067-b35ae837c19f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFNIT1AlMjBCWSUyMENBVEVHT1JZJTIwaW5hZGlufGVufDB8fDB8fHww"
                alt="Image 6"
                className="img-fluid rounded"
              />
            </div>
          </div>

          <div className="row mb-3 image-grid">
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2hvcHxlbnwwfHwwfHx8MA%3D%3D"
                alt="Image 1"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://plus.unsplash.com/premium_photo-1664202526068-3eba0944f7d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2hvcHxlbnwwfHwwfHx8MA%3D%3D"
                alt="Image 2"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1511317559916-56d5ddb62563?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNob3B8ZW58MHx8MHx8fDA%3D"
                alt="Image 3"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://plus.unsplash.com/premium_photo-1664372599811-0aa42648d1e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHNob3B8ZW58MHx8MHx8fDA%3D"
                alt="Image 4"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://images.unsplash.com/photo-1595991209266-5ff5a3a2f008?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHNob3B8ZW58MHx8MHx8fDA%3D"
                alt="Image 5"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2 mb-3">
              <img
                src="https://plus.unsplash.com/premium_photo-1664202526047-405824c633e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHNob3B8ZW58MHx8MHx8fDA%3D"
                alt="Image 6"
                className="img-fluid rounded"
              />
            </div>

            <div className="row mb-3 image-grid">
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1473187983305-f615310e7daa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 1"
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1581683705068-ca8f49fc7f45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 2"
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1580654843061-8c90a9585fec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 3"
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://plus.unsplash.com/premium_photo-1675660733755-c224251a058b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 4"
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://images.unsplash.com/photo-1572611932849-7f0f116fb2f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 5"
                  className="img-fluid rounded"
                />
              </div>
              <div className="col-6 col-md-4 col-lg-2 mb-3">
                <img
                  src="https://plus.unsplash.com/premium_photo-1664202526132-7da09cfeb243?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njd8fHNob3B8ZW58MHx8MHx8fDA%3D"
                  alt="Image 6"
                  className="img-fluid rounded"
                />
              </div>
            </div>

            <div className="row mb-3 image-grid text-center">
  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1562547342-9d3d88b6baa2?w=294&dpr=2&h=294&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXRodW1ibmFpbHx8NTExNjYwMnx8ZW58MHx8fHx8"
      alt="Kurtas"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">Kurtas</p>
  </div>

  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1739662697807-22d8285df82f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hvcEt1cnRhcyUyMCUyMFNob2VzJTIwU2hvZXMlMjAlMjBUJTIwU2hpcnRzJTIwVCUyMFNoaXJ0cyUyMCUyMEV0aG5pYyUyMFdlYXIlMjBFdGhuaWMlMjBXZWFyJTIwJTIwU2hpcnRzJTIwU2hpcnRzJTIwJTIwV2F0Y2hlcyUyMFdhdGNoZXMlMjBhbGwlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D"
      alt="Shoes"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">Shoes</p>
  </div>

  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1601608319973-2bbf90f917b5?w=294&dpr=2&h=294&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXRodW1ibmFpbHx8VWM4OFRRRmJGT2d8fGVufDB8fHx8fA%3D%3D"
      alt="T-Shirts"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">T-Shirts</p>
  </div>

  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1642517789446-55383e7e41af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNob3BLdXJ0YXMlMjAlMjBTaG9lcyUyMFNob2VzJTIwJTIwVCUyMFNoaXJ0cyUyMFQlMjBTaGlydHMlMjAlMjBFdGhuaWMlMjBXZWFyJTIwRXRobmljJTIwV2VhciUyMCUyMFNoaXJ0cyUyMFNoaXJ0cyUyMCUyMFdhdGNoZXMlMjBXYXRjaGVzJTIwYWxsJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D"
      alt="Ethnic Wear"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">Ethnic Wear</p>
  </div>

  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1723218628337-df1bd8e87bf1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHNob3BLdXJ0YXMlMjAlMjBTaG9lcyUyMFNob2VzJTIwJTIwVCUyMFNoaXJ0cyUyMFQlMjBTaGlydHMlMjAlMjBFdGhuaWMlMjBXZWFyJTIwRXRobmljJTIwV2VhciUyMCUyMFNoaXJ0cyUyMFNoaXJ0cyUyMCUyMFdhdGNoZXMlMjBXYXRjaGVzJTIwYWxsJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D"
      alt="Shirts"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">Shirts</p>
  </div>

  <div className="col-6 col-md-4 col-lg-2 mb-4">
    <img
      src="https://images.unsplash.com/photo-1629581678313-36cf745a9af9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFdhdGNoZXN8ZW58MHx8MHx8fDA%3D"
      alt="Watches"
      className="img-fluid rounded"
    />
    <p className="mt-2 fw-bold">Watches</p>
  </div>
</div>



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

            <div className=" px-4">
              <img
                src="https://cdn.gyftr.com/blog/wp-content/uploads/2024/01/24120319/2024-01-24T09_25_20.573Z-Blog-banner-Myntra.png"
                alt=""
              />
            </div>
          </div>
          {/* Repeat for more rows */}
        </div>
        <Footer />
      </div>
      {/* <Men></Men> */}
    </>
  );
}

export default Myntraweb;
