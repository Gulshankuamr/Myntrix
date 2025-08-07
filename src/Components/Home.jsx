import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Button } from "@/Components/Button";
import Footer from "./Footer";

function Home() {
  return (
    <>
      {/* Full-width banner */}
      <div className="container-fluid ">
        <div className="row">
          <img
            src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/6/8/eff01060-f706-468d-b97c-95cdf43174f91528443826867-Desktop-Home-Banner.jpg"
            alt="Home Banner"
            className="img-fluid w-100 "
          />
        </div>
      </div>

      {/* Heading */}
      <h1 className="my-4 mx-2">NICE TO SEE YOU, COME ON IN!</h1>
      <div className="container  my-4">

      </div>

      {/* Main Content Section */}
      <div className="container-fluid">
        <div className="row my-4 ">
          {/* Image Grid */}
          <div className="col-md-8 container-base">
            <div className="row g-3 ">
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563660020-bed.jpg"
                  alt="Bed"
                  className="img-fluid homeimg"
                />
              </div>
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563782565-furnishings.jpg"
                  alt="Furnishings"
                  className="img-fluid homeimg"
                />
              </div>
            </div>




            <div className="row g-3 my-4 ">
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563810789-art-n-decor.jpg"
                  alt="Bed"
                  className="img-fluid homeimg"
                />
              </div>
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563866590-lamps.jpg"
                  alt="Furnishings"
                  className="img-fluid homeimg"
                />
              </div>
            </div>




            <div className="row g-3 my-4">
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563925069-kitchen.jpg"
                  alt="Bed"
                  className="img-fluid homeimg"
                />
              </div>
              <div className="col-6">
                <img
                  src="https://assets.myntassets.com/f_webp,w_350,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/2/11517563958962-bath.jpg"
                  alt="Furnishings"
                  className="img-fluid homeimg"
                />
              </div>
            </div>

          </div>






          {/* Sidebar Links */}
          <div className="col-md-4  ">
            <div className="p-3 bg-light rounded  Sidebar" >
              <p className="mb-3">Furnishings & Bed Linen</p>
              <ul className="list-unstyled ">
                {[
                  "Bed Sheets",
                  "Bedding Sets & Bed Covers",
                  "Blankets, Quilts & Dohars",
                  "Pillows & Pillow Covers",
                  "Cushions & Cushion Covers",
                  "Curtains",
                  "Mats & Dhurries",
                  "Carpets",
                  "Bath & Bed Linen",
                  "Towels & Towel Sets",
                  "Bath Robes",
                  "Bathroom Accessories",
                  "Shower Curtains",
                  "Bath Rugs",
                  "Home Décor",
                  "Pooja Essentials",
                  "Laptop Table",
                  "Ottomans",
                  "Artificial Flowers & Plants",
                  "Candles & Candle Holders",
                  "Clocks",
                  "Planters & Garden Accessories",
                  "Bathroom Lights & Outdoor Lamps",
                  "Ceiling Lamps",
                  "Kitchen & Table",
                  "Dinnerware",
                  "Cups & Mugs",
                  "Water Bottles",
                  "Bakeware",
                  "Trays & Serveware",
                  "Bar & Drinkware",
                  "Cookware & Kitchen Tools",
                  "Kitchen Storage",
                  "Table Covers & Furnishings",
                  "Storage & Organisers",
                  "Organisers",
                  "Hooks & Holders",
                ].map((item, index) => (
                  <li key={index} className="py-1">
                    <a href="#" className="text-decoration-none text-dark">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* box-3 */}
        <div className="row g-3 mx-2 my-4">
          <div className="row ">
            <img
              src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/1/11517478281102-Home-page-Desktop_12.jpg"
              alt="Bed"
              className="img-fluid"
            />
            <div className="col-4">
              <img
                src="https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/1/11517485441956-Wedding-checklist.jpg"
                alt="Bed"
                className="img-fluid homeimg"
              />
            </div>
            <div className="col-4">
              <img
                src="https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/1/11517478592904-Home-page-Desktop_14.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
            </div>

            <div className="col-4">
              <img
                src="https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/1/11517478592892-Home-page-Desktop_15.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
            </div>
          </div>

          {/* box-last */}

          <div className="row g-3 mx-2 my-4">
            <div className="row">
              <img
                src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2018/2/1/11517478696928-Home-page-Desktop_16.jpg"
                alt="Furnishings"
                className="img-fluid "
              />
            </div>
            <div className="col-3">
              <img
                src="https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2022/4/26/13606c4a-14e9-48e4-a56a-a9c3979e7db21650971940091-swayam_logo_new_1980_x_1280.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
            </div>
            <div className="col-3">
              <img
                src="https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2022/3/17/ff6b8a0b-83fa-4f9f-bbb3-0fc51fd9454a1647517771374-updated-logo.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
            </div>
            <div className="col-3">
              <img
                src="https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2022/3/17/9830dff5-9056-402f-9bf0-ba3ead0abcaf1647499996169-SPACES---LOGO-01--BEDBATHRUGS-.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
            </div>
            <div className="col-3">
              <img
                src="https://assets.myntassets.com/f_webp,w_196,c_limit,fl_progressive,dpr_2.0/assets/images/banners/2019/3/1/a38e440e-1ff7-4092-acbe-46d74b38384a1551443106457-Home-page-Desktop-Brands_13.jpg"
                alt="Furnishings"
                className="img-fluid homeimg"
              />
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
              <Footer/>

        </div>
      </div>
    </>
  );
}

export default Home;
