import React, { useState, useEffect, useRef } from "react";

////////////////////////////////////////////////////////////////////////
const features = [
  {
    title: "Premium Ingredients",
    desc: "Only the finest, fresh and organic ingredients sourced from trusted local farms.",
    img: "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    title: "Innovative Cooking Techniques",
    desc: "Our chefs use modern culinary methods to bring out unique flavors and textures.",
    img: "https://images.pexels.com/photos/2232/vegetables-italian-pizza-restaurant.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    title: "Exceptional Customer Experience",
    desc: "We prioritize your satisfaction with personalized service and swift responses.",
    img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];
////////////////////////////////////////////////////////////////////////

const FeatureItem = ({ feature, delay }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  ////////////////////////////////////////////////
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
  ////////////////////////////////////////////////
  return (
    ////////////////////////////////////////////////
    <div
      ref={ref}
      className={`flex flex-col items-center p-6 shadow-lg rounded-xl bg-white transform transition-all duration-700
                  ${
                    visible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-10 scale-95"
                  }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img
        src={feature.img}
        alt={feature.title}
        className="w-40 h-40 object-cover rounded-full mb-6"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
      <p className="text-gray-700">{feature.desc}</p>
    </div>
    ////////////////////////////////////////////////
  );
};

export default function WhyChooseUs() {
  return (
    ////////////////////////////////////////////////
    <section className="py-20 px-6 xl:px-24 bg-gray-50 text-center max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-12">Why Choose Us</h2>

      <div className="grid md:grid-cols-3 gap-10">
        {features.map((feature, idx) => (
          <FeatureItem key={idx} feature={feature} delay={0.3 + idx * 0.3} />
        ))}
      </div>
    </section>
    ////////////////////////////////////////////////
  );
}
