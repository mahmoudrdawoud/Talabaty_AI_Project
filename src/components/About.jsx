import React, { useEffect, useState, useRef } from "react";
import aboutImage from "../assets/about.avif";

export default function About() {
  /*****************************************************************/
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  /****************************************/
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target); // لمرة واحدة فقط
          }
        });
      },
      { threshold: 0.3 } // يظهر عند وصول 30% من العنصر
    );
    /****************************************/
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);
  /*****************************************************************/
  return (
    //////////////////////////////////////////////////////////////////////
    <section
      ref={sectionRef}
      id="about"
      className="py-20 px-6 md:px-24 bg-white flex flex-col md:flex-row items-start gap-20"
    >
      {/* /////////////////////////////////////////// */}
      <div className="flex-1 max-w-3xl">
        <h2
          className={`text-3xl font-bold mb-6 text-gray-900 transition-all duration-1000 ease-out
            ${
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          style={{ transitionDelay: "0.2s" }}
        >
          About Talabaty AI
        </h2>

        {[
          `Talabaty AI is a revolutionary dining concept that leverages
           cutting-edge artificial intelligence technologies to transform every
           aspect of your dining experience. From smart, personalized menu
           recommendations tailored to your unique tastes and dietary needs to
           efficient order processing that minimizes wait times, Talabaty AI aims
           to redefine convenience and quality in the restaurant industry.`,

          `Our AI-driven system analyzes customer preferences, seasonal
           ingredients, and culinary trends to curate a menu that is both
           innovative and satisfying. By combining traditional culinary artistry
           with modern technology, we ensure that each dish not only delights the
           palate but also promotes sustainability and freshness.`,

          `Beyond the kitchen, Talabaty AI enhances service efficiency by
           optimizing staff workflow and delivery logistics, guaranteeing prompt
           and courteous service. Our commitment extends to creating an engaging
           dining atmosphere where technology seamlessly supports human touch,
           making every visit memorable and enjoyable.`,
        ].map((text, i) => (
          <p
            key={i}
            className={`leading-8 text-gray-800 mb-6 transition-all duration-1000 ease-out
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            style={{ transitionDelay: `${0.4 + i * 0.3}s` }}
          >
            {text}
          </p>
        ))}
      </div>
      {/* /////////////////////////////////////////// */}

      {/* /////////////////////////////////////////// */}
      <div className="flex-1 flex justify-center md:justify-end mt-6 md:mt-12">
        <img
          src={aboutImage}
          alt="About Talabaty AI"
          className={`w-full max-w-2xl rounded-xl shadow-2xl transform transition-all duration-1000 ease-out
            ${
              visible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-12 scale-90"
            }`}
        />
      </div>
       {/* /////////////////////////////////////////// */}
    </section>
    //////////////////////////////////////////////////////////////////////
  );
}
