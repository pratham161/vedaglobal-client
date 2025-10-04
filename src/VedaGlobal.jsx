import React, { useEffect, useState } from "react";
import "./VedaGlobal.css";
import axiosInstance from "./Axiosconfig";
import { Link } from "react-router-dom";

const VedaGlobal = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form, e.target.value)
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosInstance.post('/contact/create', form);

      setForm({ name: '', email: '', subject: '', message: '' });
      alert(res.data.message || 'message sent successfully!');
    } catch (e) {
      console.log(e)
      const errorMessage = e.response?.data?.error || 'Something went wrong. Please try again.';
      alert(errorMessage);
    }
  };

  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    company: '',
    quantity: '',
    message: ''
  });

  const handleQuoteChange = (e) => {
    setQuoteForm({ ...quoteForm, [e.target.name]: e.target.value });
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosInstance.post('/quote/create', quoteForm);
      alert(res.data.message || 'Quote request submitted successfully!');
      setQuoteForm({
        name: '',
        email: '',
        phone: '',
        country: '',
        company: '',
        quantity: '',
        message: ''
      });
      alert('request sent successfully!');
      setQuoteOpen(false); // Close modal after success
    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.error || 'Failed to submit quote. Try again.';
      alert(errMsg);
    }
  };





  useEffect(() => {
    const gsapScript = document.createElement("script");
    gsapScript.src =
      "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js";
    gsapScript.async = true;
    document.body.appendChild(gsapScript);

    const scrollTriggerScript = document.createElement("script");
    scrollTriggerScript.src =
      "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js";
    scrollTriggerScript.async = true;
    document.body.appendChild(scrollTriggerScript);

    gsapScript.onload = () => {
      if (window.gsap) {
        const gsap = window.gsap;
        const { ScrollTrigger } = window;
        gsap.registerPlugin(ScrollTrigger);

        // Capsule loader animation
        const tl = gsap.timeline();
        tl.to(".loading", { width: "100%", duration: 0.7, delay: 0.3 })
          .to(".capsuleLogo", { scale: 2, duration: 0.5, opacity: 0 }, "a")
          .to(".capsul", { clipPath: "inset(0% 0% 0% 0%)" }, "a");

        // Background zoom
        gsap.timeline({
          scrollTrigger: {
            trigger: ".page1",
            start: "90% 80%",
            end: "155% 80%",
            scrub: true,
          },
        }).to("#bgImage", { scale: 1.05 });

        // Page4 slideshow with text
        const slides = gsap.utils.toArray(".slide");
        let slideTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".page4",
            start: "top top",
            end: "+=2000",
            scrub: true,
            pin: true,
          },
        });

        slides.forEach((slide, i) => {
          const img = slide.querySelector(".slide-img");
          const text = slide.querySelector(".slide-text");

          if (i === 0) {
            gsap.set([img, text], { opacity: 1 });
          }
          slideTl.to([img, text], { opacity: 1, duration: 1 }, i * 2);
          slideTl.to({}, { duration: 1 });
          slideTl.to([img, text], { opacity: 0, duration: 1 }, i * 2 + 1.5);
        });


      }
    };
  }, []);








  return (
    <div id="smooth-wrapper">
      <div id="smooth-content" className="font-sans text-gray-900">
        {/* Page 1 */}
        <div className="page1 relative h-screen flex flex-col justify-between overflow-hidden">
          {/* Capsule Loader */}
          <div className="capsuleBox">
            <div className="capsuleLogo">
              <h1>Veda Global</h1>
              <div className="loading"></div>
            </div>
          </div>

          {/* Background */}
          <div className="capsul bg-transparent relative flex flex-col h-full">
            <img
              id="bgImage"
              src="./images/Ship1.jpg"
              alt="Ship"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-black/50 z-10"></div>

            {/* Top Bar */}
            <div className="relative z-20 flex flex-col md:flex-row items-center justify-between p-4 md:p-6 gap-4 md:gap-0">
              <div className="flex items-center gap-3 md:gap-4 text-center md:text-left">
                <img
                  src="./images/logobg.png"
                  alt="Veda Global Logo"
                  className="w-20 h-20 md:w-24 md:h-24 object-contain"
                />
                <div>
                  <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-snug">
                    Veda Global
                  </h1>
                  <p className="text-white text-lg md:text-xl opacity-80">
                    Exporting dreams of India
                  </p>
                </div>
              </div>

              {/* Right side: Button */}
              <button
                onClick={() => setQuoteOpen(true)}
                className="bg-white hover:bg-gray-200 text-black px-5 py-2 rounded-lg flex items-center gap-2 text-lg md:text-xl"
              >
                Get Quote <i className="ri-arrow-right-up-line"></i>
              </button>
            </div>



            {/* Bottom Section */}
            <div className="relative z-20 flex flex-col items-center text-center gap-4 p-6 mt-auto">
              <h3 className="text-white text-2xl font-semibold z-20 self-end text-right w-full">
                Premium Indian Spices and Honey, Delivered Globally
              </h3>
              <button
                onClick={() => setMenuOpen(true)}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center gap-2 z-20 relative"
              >
                Menu <i className="ri-menu-fill"></i>
              </button>
              <h4 className="text-white text-lg max-w-2xl z-20">
                Delivering premium Indian spices and honey with integrity worldwide.
              </h4>
            </div>

          </div>
        </div>


        {/* Page 2 */}
        {/* <div className="page2 bg-white py-20 px-6 text-center">
          <h4 className="text-xl md:text-2xl font-medium text-gray-700 max-w-4xl mx-auto">
            Welcome to the vibrant world of Veda Global, where the richness of
            Indian spices, cardamom, and honey is thoughtfully harvested and
            carefully delivered to your doorstep.
          </h4>
        </div> */}

        {/* Page 3 */}
        <div id="products" className="page3 py-20 px-6 bg-gray-50">
          <div className="grid md:grid-cols-2 gap-6 items-center">

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <img
                src="./images/greenchilli.jpg"
                alt="Green Chilli"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
              <img
                src="./images/onion.jpg"
                alt="Onion"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
              <img
                src="./images/honey.jpg"
                alt="honey"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
              <img
                src="./images/pomegranate.jpg"
                alt="pomegranate"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>

            {/* Text Section */}
            <h4 className="text-xl md:text-4xl font-medium text-gray-700 max-w-4xl mx-auto">
              Welcome to the vibrant world of Veda Global, where the richness of
              Indian spices, cardamom, and honey is thoughtfully harvested and
              carefully delivered to your doorstep.
              <p className="text-lg text-gray-700 leading-relaxed mt-6">
                Experience the authentic flavors and natural goodness sourced
                directly from fertile lands and crafted with unwavering honesty
                and trust.
              </p>
            </h4>
          </div>
        </div>



        {/* Page 4 Slideshow */}
        <div className="page4 relative h-screen flex items-center justify-center text-white overflow-hidden">
          {/* Slide Template */}
          {[
            { img: "./images/honey.jpg", title: "Premium Honey", slug: "honey" },
            { img: "./images/greenchilli.jpg", title: "Fresh Green Chilli", slug: "greenchilli" },
            { img: "./images/onion.jpg", title: "Organic Onions", slug: "onion" },
            { img: "./images/coconut.jpg", title: "Natural Coconuts", slug: "coconut" },
            { img: "./images/redchilli.jpg", title: "Red Chilli", slug: "chilli" },
            { img: "./images/cardamom.jpg", title: "Finest Cardamom", slug: "cardamom" },
          ].map((item, index) => (
            <div
              key={index}
              className="slide absolute  w-full h-full flex items-center justify-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="slide-img absolute  w-full h-full object-cover opacity-0"
              />
              <div className="absolute text-center">
                <h2 className="slide-text text-4xl md:text-6xl font-bold drop-shadow-lg opacity-0 mb-6">
                  {item.title}
                </h2>
                <div className="flex justify-center gap-4">
                  {/* Get Quote button */}
                  <button
                    className="bg-white text-black border border-black px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-500 hover:text-white transition"
                    onClick={() => {
                      setQuoteOpen(true);
                      setQuoteForm((prev) => ({ ...prev, subject: `Quote for ${item.title}` }));
                    }}
                  >
                    Get a Quote
                  </button>

                  <Link
                    to={`/product/${item.slug}`}
                    className="border border-black bg-white text-black px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-500 hover:text-white transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read More...
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>


        {/* Page 5 Products Section */}
        <div id="products" className="page3 py-20 px-6 bg-gray-50">
          {/* <h2 className="text-3xl font-bold text-center mb-10">🌿 Our Products</h2> */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Honey",
                image: "/images/honey.jpg",
                desc: "Coco Peat, also known as coir pith or coir dust, is a natural, fibrous by-product of coconut husk processing."
              },
              {
                name: "Green Chilli",
                image: "./images/greenchilli.jpg",
                desc: "Cow dung compost is a nutrient-rich organic fertilizer made from decomposed cow manure."
              },
              {
                name: "Onion",
                image: "./images/onion.jpg",
                desc: "Vermi compost is a high-quality organic fertilizer produced by earthworms."
              },
              {
                name: "Coconut",
                image: "./images/coconut.jpg",
                desc: "Coco Peat, also known as coir pith or coir dust, is a natural, fibrous by-product of coconut husk processing."
              },
              {
                name: "Chilli",
                image: "./images/redchilli.jpg",
                desc: "Cow dung compost is a nutrient-rich organic fertilizer made from decomposed cow manure."
              },
              {
                name: "Cardamom",
                image: "./images/cardamom.jpg",
                desc: "Vermi compost is a high-quality organic fertilizer produced by earthworms."
              }
            ].map((product, index) => {
              const slug = product.name.toLowerCase().replace(/\s+/g, '');

              return (

                <Link to={`/product/${slug}`} key={index} className="block">
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-contain bg-gray-100"
                    />
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold mb-3">{product.name}</h3>
                      <p className="text-gray-600 text-sm flex-1">{product.desc}</p>

                    </div>
                  </div>

                </Link>

              )
            }
            )}
          </div>
        </div>





        {/* Contact Form */}
        <div id="contact" className="contact py-20 px-6 bg-white text-center">
          <h2 className="text-3xl font-bold mb-6"> Contact Us</h2>
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6 text-left">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="border rounded-lg px-3 py-2 w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 w-full"
            />
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="border rounded-lg px-3 py-2 w-full md:col-span-2"
            />
            <textarea
              placeholder="Your Message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 w-full md:col-span-2"
            ></textarea>
            <button type="submit" className="bg-blue-400 hover:bg-blue-500 text-black font-semibold py-2 rounded-lg md:col-span-2">
              Send Message
            </button>
          </form>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-10 px-6" id="footer">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 footer-container">

            {/* About */}
            <div className="footer-about">
              <h2 className="text-2xl font-bold mb-4">Veda Global</h2>
              <p className="text-gray-400">
                Premium Indian Spices & Honey, Delivered Worldwide with Integrity.
              </p>
            </div>

            {/* Quick Links */}
            {/* Quick Links */}
            <div className="footer-links">
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    🏠 Home
                  </a>
                </li>
                {/* <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    ℹ About
                  </a>
                </li> */}
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    🌿 Products
                  </a>
                </li>
                {/* <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("quality")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    ✅ Quality
                  </a>
                </li> */}
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    📩 Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-blue-400"
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      setQuoteOpen(true);

                    }}
                  >
                    💬 Get a Quote
                  </a>
                </li>
              </ul>
            </div>


            {/* Contact */}
            <div className="footer-contact">
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <p className="text-gray-400 flex items-center gap-2">
                <i className="ri-mail-line"></i> info@vedaglobal.com
              </p>
              <p className="text-gray-400 flex items-center gap-2">
                <i className="ri-phone-line"></i> +918010679660
              </p>
              <p className="text-gray-400 flex items-center gap-2">
                <i className="ri-map-pin-line"></i> ‘Sumit’, First Floor, Laxmi Karanja,
                Ahmednagar ­ 414 001 (Maharashtra), India
              </p>

              {/* Social Icons */}
              <div className="flex gap-4 mt-4 text-2xl social-icons">
                <a href="#" className="hover:text-blue-400"><i className="ri-facebook-fill"></i></a>
                <a href="#" className="hover:text-pink-400"><i className="ri-instagram-line"></i></a>
                <a href="#" className="hover:text-blue-600"><i className="ri-linkedin-box-fill"></i></a>
                <a href="#" className="hover:text-sky-400"><i className="ri-twitter-x-line"></i></a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="footer-bottom mt-10 border-t border-gray-700 pt-6 text-center">
            <p className="text-gray-400">© 2025 Veda Global. All Rights Reserved.</p>
          </div>
        </footer>

      </div>

      {/* Quote Modal */}
      {quoteOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-4xl shadow-lg w-full max-w-lg p-8 relative">
            <button
              onClick={() => setQuoteOpen(false)}
              className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-gray-700"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-center mb-2">
              🚢 Get Your Free Quote!
            </h2>
            <p className="text-center text-gray-600 mb-6">
              Fill in your details and our team will reach out soon.
            </p>
            <form onSubmit={handleQuoteSubmit} className="space-y-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Name"
                  name="name"
                  value={quoteForm.name}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2"
                />
                <input
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={quoteForm.email}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2"
                />
              </div>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Phone"
                  name="phone"
                  value={quoteForm.phone}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2"
                />
                <select
                  name="country"
                  value={quoteForm.country}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2">
                  <option>Country</option>
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                </select>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Company"
                  name="company"
                  value={quoteForm.company}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Quantity"
                  name="quantity"
                  value={quoteForm.quantity}
                  onChange={handleQuoteChange}
                  className="w-1/2 border rounded-lg px-3 py-2"
                />
              </div>
              <textarea
                placeholder="Message"
                rows="3"
                name="message"
                value={quoteForm.message}
                onChange={handleQuoteChange}
                className="w-full border rounded-lg px-3 py-2"
              ></textarea>
              <button type="submit" className="w-full bg-blue-400 hover:bg-blue-500 text-black font-bold py-2 rounded-lg">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Overlay Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 relative w-80">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-gray-800"
            >
              &times;
            </button>
            <ul className="space-y-4 text-lg font-medium">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  🏠 Home
                </a>
              </li>
              {/* <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  ℹ️ About Us
                </a>
              </li> */}
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  🌿 Products
                </a>
              </li>
              {/* <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.getElementById("quality")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  ✅ Quality Standards
                </a>
              </li> */}
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  📩 Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    setQuoteOpen(true);

                  }}
                >
                  💬 Get a Quote
                </a>
              </li>
            </ul>

          </div>
        </div>
      )}
    </div>
  );
};

export default VedaGlobal;
