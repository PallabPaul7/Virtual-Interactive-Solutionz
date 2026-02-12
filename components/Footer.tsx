"use client";

import { BsFacebook, BsLinkedin, BsInstagram, BsTwitter } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="border-t py-6 text-center text-sm">

      {/* Social Icons */}
      <div className="flex justify-center gap-4 mb-4">
        <span className="flex items-center gap-1 cursor-pointer">
          <BsFacebook size={14} /> Facebook
        </span>

        <span className="flex items-center gap-1 cursor-pointer">
          <BsLinkedin size={14} /> LinkedIn
        </span>

        <span className="flex items-center gap-1 cursor-pointer">
          <BsInstagram size={14} /> Instagram
        </span>

        <span className="flex items-center gap-1 cursor-pointer">
          <BsTwitter size={14} /> Twitter
        </span>
      </div>

      {/* Policy Links */}
      <div className="flex justify-center gap-6 mb-4 text-xs">
        <span className="cursor-pointer hover:underline">
          Refunds & Cancellations
        </span>

        <span className="cursor-pointer hover:underline">
          Terms & Conditions
        </span>

        <span className="cursor-pointer hover:underline">
          Privacy Policy
        </span>
      </div>

      {/* Copyright */}
      <p className="text-xs">
        © 2026 ViSolutionz Clone
      </p>

    </footer>
  );
}
