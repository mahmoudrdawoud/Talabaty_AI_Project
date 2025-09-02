import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    ///////////////////////////////////////////////////////////////////////////////
    <footer className="bg-gray-900 text-white py-8 px-6 text-center">
      <p className="text-lg font-semibold">
        © 2026 Talabaty AI. All rights reserved.
      </p>
      {/* //////////////////////////////////////////// */}
      <div className="flex justify-center gap-4 mt-3 text-yellow-400 text-xl">
        <a href="https://www.facebook.com/mahmoudrdawoud" aria-label="Facebook">
          <FaFacebookF />
        </a>
        <a
          href="https://www.instagram.com/mahmoudrdawoud"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a href="https://twitter.com/mahmoudrdawoud" aria-label="Twitter">
          <FaTwitter />
        </a>
      </div>
      {/* //////////////////////////////////////////// */}
      <p className="mt-4 text-gray-400 text-sm">
        Privacy Policy | Terms of Service
      </p>
    </footer>
    ///////////////////////////////////////////////////////////////////////////////
  );
}
