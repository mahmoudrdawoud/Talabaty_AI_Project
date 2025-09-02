import React, { useState, useRef, useEffect, memo } from "react";

import grilledSalmon from "../assets/grilled-salmon.jpg";
import spicyTacos from "../assets/spicy-chicken-tacos.jpg";
import vegetarianPasta from "../assets/vegetarian-pasta.jpg";
import classicCheeseburger from "../assets/classic-cheeseburger.jpg";
import margheritaPizza from "../assets/margherita-pizza.jpg";
import caesarSalad from "../assets/caesar-salad.jpg";
import beefStirFry from "../assets/beef-stir-fry.jpg";
import chocolateLavaCake from "../assets/chocolate-lava-cake.jpg";
import shrimpScampi from "../assets/shrimp-scampi.jpg";
import greekSalad from "../assets/greek-salad.jpg";

/////////////////////////////////////////////////////////////////////////////
const items = [
  {
    name: "Grilled Salmon",
    desc: "Freshly grilled salmon fillet with asparagus.",
    image: grilledSalmon,
  },
  {
    name: "Spicy Chicken Tacos",
    desc: "Three soft tacos with seasoned chicken and salsa.",
    image: spicyTacos,
  },
  {
    name: "Vegetarian Pasta",
    desc: "Pasta with seasonal vegetables in garlic-olive sauce.",
    image: vegetarianPasta,
  },
  {
    name: "Classic Cheeseburger",
    desc: "Juicy beef patty with cheddar cheese and lettuce.",
    image: classicCheeseburger,
  },
  {
    name: "Margherita Pizza",
    desc: "Pizza with fresh tomatoes, mozzarella, and basil.",
    image: margheritaPizza,
  },
  {
    name: "Caesar Salad",
    desc: "Romaine lettuce with Caesar dressing and croutons.",
    image: caesarSalad,
  },
  {
    name: "Beef Stir Fry",
    desc: "Tender beef strips sautéed with vegetables.",
    image: beefStirFry,
  },
  {
    name: "Chocolate Lava Cake",
    desc: "Warm chocolate cake with molten center.",
    image: chocolateLavaCake,
  },
  {
    name: "Shrimp Scampi",
    desc: "Shrimp in garlic butter and white wine sauce.",
    image: shrimpScampi,
  },
  {
    name: "Greek Salad",
    desc: "Cucumbers, tomatoes, olives, feta cheese with olive oil.",
    image: greekSalad,
  },
];
/////////////////////////////////////////////////////////////////////////////
const MenuItem = memo(({ item }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  ///////////////////////////////////////////////
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, []);
  ///////////////////////////////////////////////
  return (
    ///////////////////////////////////////////////
    <div
      ref={ref}
      className={`bg-white shadow-md p-4 rounded flex flex-col items-center transform transition-all duration-500
                  ${
                    visible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-10 scale-95"
                  }
                  hover:scale-105 cursor-pointer`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-44 object-cover rounded mb-3"
        loading="lazy"
      />
      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
      <p className="text-gray-600 text-sm">{item.desc}</p>
    </div>
    ///////////////////////////////////////////////
  );
});

export default function Menu() {
  ///////////////////////////
  const [page, setPage] = useState(0);
  const itemsPerPage = 6;
  const pageCount = Math.ceil(items.length / itemsPerPage);

  const displayedItems = items.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );
  ///////////////////////////

  return (
    ///////////////////////////////////////////////
    <section
      id="menu"
      className="py-16 px-6 xl:px-24 bg-gray-50 text-center max-w-7xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-6">Menu Highlights</h2>
      {/* /////////////////////////// */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mb-8">
        {displayedItems.map((item, idx) => (
          <MenuItem key={idx} item={item} />
        ))}
      </div>
      {/* /////////////////////////// */}

      {/* /////////////////////////// */}
      <div className="flex justify-center gap-3">
        {[...Array(pageCount)].map((_, idx) => (
          <button
            key={idx}
            className={`w-5 h-5 rounded-full focus:outline-none transition-shadow duration-200
              ${
                page === idx
                  ? "bg-yellow-400 shadow-lg"
                  : "bg-gray-400 hover:shadow-yellow-300"
              }`}
            onClick={() => setPage(idx)}
            aria-label={`Go to page ${idx + 1}`}
          />
        ))}
      </div>
      {/* /////////////////////////// */}
    </section>
    ///////////////////////////////////////////////
  );
}
