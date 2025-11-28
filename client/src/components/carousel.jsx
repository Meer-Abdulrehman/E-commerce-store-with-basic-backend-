import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import slide1 from "../assets/slide1.jpeg";
import slide2 from "../assets/slide2.jpeg";
import slide3 from "../assets/slide3.jpeg";

const slides = [
  {
    id: 1,
    title: "Welcome to MyStore",
    description:
      "Buy and sell products easily. Explore high-quality items today.",
    image: slide1,
  },
  {
    id: 2,
    title: "Discover Amazing Deals",
    description: "Check out our trending products and exclusive discounts.",
    image: slide2,
  },
  {
    id: 3,
    title: "Sell Your Products",
    description: "Join as a seller and grow your business with us.",
    image: slide3,
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-lg shadow-lg mt-10">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <picture>
            {/* srcSet: allow browsers to pick higher-density versions on retina devices.
                If you have dedicated @2x/@3x files, replace the repeated paths accordingly. */}
            <source
              srcSet={`${slide.image} 1x, ${slide.image} 2x`}
              sizes="100vw"
            />
            <img
              src={slide.image}
              alt={slide.title}
              loading="lazy"
              className="w-full h-full object-cover"
              style={{ imageRendering: "auto" }}
            />
          </picture>

          <div
            className="absolute inset-0 flex flex-col justify-center items-start p-10"
            style={{
              background:
                "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.3), rgba(0,0,0,0))",
            }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {slide.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-lg">
              {slide.description}
            </p>
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Shop Now
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              idx === current ? "bg-white" : "bg-gray-400"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
