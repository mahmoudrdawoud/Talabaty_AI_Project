import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import image from "../assets/image.png";

export default function Hero() {
  //////////////////////////////////////////////////////////////////////
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);
  //////////////////////////////////////////////////////////////////////

  return (
    ////////////////////////////////////////////////////////////
    <section
      className="relative flex flex-col justify-center items-center text-center text-white min-h-screen px-6 md:px-20 lg:px-40"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ////////////////////////////// */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>

      <div
        className={`relative z-10 flex flex-col gap-6 md:gap-8 p-8 md:p-12 rounded-xl max-w-3xl
                    transition-opacity duration-1000 ease-in-out
                    ${
                      loaded
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-snug animate-fadeIn">
          Welcome to <span className="text-yellow-400">Talabaty AI</span>
        </h1>
        <p className="text-sm md:text-lg text-gray-200 animate-fadeIn delay-300">
          Experience the future of dining with Talabaty AI, where culinary
          artistry meets cutting-edge technology.
        </p>
        <Link
          to="/order"
          className="mt-4 inline-block bg-yellow-400 text-black px-10 py-4 rounded-full font-bold 
                     hover:bg-yellow-500 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-400 text-lg animate-fadeIn delay-500"
        >
          Order Now
        </Link>
      </div>
      {/* ////////////////////////////// */}

      {/* Animations */}
      <style>{`
        .animate-fadeIn {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.8s forwards;
        }
        .animate-fadeIn.delay-300 {
          animation-delay: 0.3s;
        }
        .animate-fadeIn.delay-500 {
          animation-delay: 0.5s;
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
    ////////////////////////////////////////////////////////////
  );
}
