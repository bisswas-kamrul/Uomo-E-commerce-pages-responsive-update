import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import futtar from "../../assets/futtar.png";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPowerOff,
  FaCcPaypal,
  FaCcVisa,
} from "react-icons/fa";
import { Link } from "react-router";
import { SiDiscover } from "react-icons/si";
import { RiMastercardLine } from "react-icons/ri";

const Futtor = () => {
  return (
    <div className="mt-20 bg-gray-100 py-16">
      <Container>
        <Flex className="flex-col md:flex-row flex-wrap justify-between gap-10">
          {/* Logo & Contact */}
          <div className="flex-1 min-w-[250px]">
            <Link to="/">
              <Image ImgSrc={futtar} AltSrc="futtar" />
            </Link>
            <p className="text-sm text-gray-600 mt-2">
              1418 River Drive, Suite 35 Cottonhall, CA 9622 United States
            </p>
            <p className="text-sm text-gray-600">sale@uomo.com</p>
            <p className="text-sm text-gray-600">+1 246-345-0695</p>
            <Flex className="gap-4 mt-4 text-gray-600 text-xl">
              <FaFacebook className="hover:text-blue-600 transition" />
              <FaTwitter className="hover:text-blue-400 transition" />
              <FaInstagram className="hover:text-pink-500 transition" />
              <FaYoutube className="hover:text-red-600 transition" />
              <FaPowerOff className="hover:text-black transition" />
            </Flex>
          </div>

          {/* Company */}
          <div className="flex-1 min-w-[150px]">
            <h4 className="font-bold text-gray-800 mb-3">Company</h4>
            <Link to="/About">
              <p className="text-gray-600 text-sm mb-2 hover:text-black transition">
                About Us
              </p>
            </Link>
            <p className="text-gray-600 text-sm mb-2">Careers</p>
            <p className="text-gray-600 text-sm mb-2">Affiliates</p>
            <p className="text-gray-600 text-sm mb-2">Blog</p>
            <p className="text-gray-600 text-sm mb-2">Contact Us</p>
          </div>

          {/* Shop */}
          <div className="flex-1 min-w-[150px]">
            <h4 className="font-bold text-gray-800 mb-3">Shop</h4>
            <Link to="/Shop">
              <p className="text-gray-600 text-sm mb-2 hover:text-black transition">
                New Arrivals
              </p>
            </Link>
            <p className="text-gray-600 text-sm mb-2">Accessories</p>
            <p className="text-gray-600 text-sm mb-2">Men</p>
            <p className="text-gray-600 text-sm mb-2">Women</p>
            <p className="text-gray-600 text-sm mb-2">Shop All</p>
          </div>

          {/* Help */}
          <div className="flex-1 min-w-[150px]">
            <h4 className="font-bold text-gray-800 mb-3">Help</h4>
            <p className="text-gray-600 text-sm mb-2">Customer Service</p>
            <p className="text-gray-600 text-sm mb-2">My Account</p>
            <p className="text-gray-600 text-sm mb-2">Find a Store</p>
            <p className="text-gray-600 text-sm mb-2">Legal & Privacy</p>
            <p className="text-gray-600 text-sm mb-2">Contact</p>
            <p className="text-gray-600 text-sm mb-2">Gift Card</p>
          </div>

          {/* Subscribe */}
          <div className="flex-1 min-w-[250px]">
            <h4 className="font-bold text-gray-800 mb-3">Subscribe</h4>
            <p className="text-gray-600 text-sm mb-2">
              Be the first to get the latest news about trends, promotions, and
              much more!
            </p>
            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full h-10 px-3 border border-gray-300 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <p className="text-gray-600 text-sm mb-3">Secure payments</p>
            <Flex className="gap-3 text-3xl">
              <SiDiscover className="text-gray-700" />
              <RiMastercardLine className="text-gray-700" />
              <FaCcPaypal className="text-blue-600" />
              <FaCcVisa className="text-blue-500" />
            </Flex>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Futtor;
