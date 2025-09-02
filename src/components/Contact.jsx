import React, { useState, useEffect } from "react";

export default function Contact() {
  ///////////////////////////////////////////////////////////////
  const [loaded, setLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 50);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };
  ///////////////////////////////////////////////////////////////
  return (
    ///////////////////////////////////////////////////////////////
    <section
      id="contact"
      className="py-20 px-6 xl:px-24 bg-gray-50 max-w-7xl mx-auto"
    >
      <h2
        className={`text-3xl font-bold mb-12 text-center transition-opacity duration-1000 ease-in-out ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{ transitionDelay: "0.2s" }}
      >
        Contact Us
      </h2>
      {/* /////////////////////////////////////////////////////////////// */}
      <div className="grid md:grid-cols-2 gap-12">
        <div
          className={`bg-white p-8 rounded-xl shadow-lg transition-opacity duration-1000 ease-in-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.4s" }}
        >
          {submitted && (
            <p className="bg-green-100 text-green-800 px-4 py-2 rounded mb-4 text-center">
              Your message has been sent successfully!
            </p>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-black px-6 py-3 rounded font-bold hover:bg-yellow-500 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
        {/* /////////////////////////////////////////////////////////////// */}

        {/* /////////////////////////////////////////////////////////////// */}
        <div
          className={`flex flex-col gap-6 justify-center transition-opacity duration-1000 ease-in-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0.6s" }}
        >
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Get in Touch</h3>
            <p className="text-gray-700">
              <strong>Address:</strong> 123 Talabaty Street, Gaza, Palestine
            </p>
            <p className="text-gray-700">
              <strong>Phone:</strong> +970 595 918 786
            </p>
            <p className="text-gray-700">
              <strong>Email:</strong> mahmoudrdawoud@gmail.com
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Our Location</h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.123456789!2d34.456!3d31.501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMwJzQ4LjAiTiAzNMKwMjcnMDcuMCJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="250"
              className="rounded"
              allowFullScreen=""
              loading="lazy"
              title="Talabaty AI Location"
            ></iframe>
          </div>
        </div>
        {/* /////////////////////////////////////////////////////////////// */}
      </div>
    </section>
    ///////////////////////////////////////////////////////////////
  );
}
