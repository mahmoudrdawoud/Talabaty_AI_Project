import React, { useRef, useState, useEffect } from "react";

////////////////////////////////////////////////////////////////////////////////
const chefs = [
  {
    name: "Chef Ahmed Al-Saleh",
    bio: "Expert in Mediterranean cuisine with over 15 years of experience. Passionate about fresh ingredients and traditional flavors.",
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Chef Lina Mahmoud",
    bio: "Specializes in modern fusion dishes combining Middle Eastern and international flavors with creative presentations.",
    img: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Chef Omar Khalil",
    bio: "Master of grilling and barbecue techniques, known for bold and smoky flavors that delight every guest.",
    img: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];
////////////////////////////////////////////////////////////////////////////////

const ChefCard = ({ chef, delay }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  ////////////////////////////////////////////////////////////////////////////////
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
  ////////////////////////////////////////////////////////////////////////////////
  return (
    ////////////////////////////////////////
    <div
      ref={ref}
      className={`bg-white rounded-xl shadow-lg p-6 flex flex-col items-center transform transition-all duration-700
        ${
          visible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95"
        }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img
        src={chef.img}
        alt={chef.name}
        className="w-40 h-40 object-cover rounded-full mb-6"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{chef.name}</h3>
      <p className="text-gray-700">{chef.bio}</p>
    </div>
    ////////////////////////////////////////
  );
};

export default function Chefs() {
  return (
    ////////////////////////////////////////
    <section
      id="chefs"
      className="py-20 px-6 xl:px-24 bg-gray-100 text-center max-w-7xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-10 text-gray-900">Meet Our Chefs</h2>
      <div className="grid md:grid-cols-3 gap-10">
        {chefs.map((chef, idx) => (
          <ChefCard key={idx} chef={chef} delay={0.3 + idx * 0.3} />
        ))}
      </div>
    </section>
    ////////////////////////////////////////
  );
}
////////////////////////////////////////////////////////////////////////////////
