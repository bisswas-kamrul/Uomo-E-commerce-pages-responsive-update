import React, { useEffect, useState } from "react";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import logo from "../../assets/logo.png";
import { Link } from "react-router";
import { IoIosSearch } from "react-icons/io";
import { FaRegUser } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { IoIosNotificationsOutline } from "react-icons/io";
import { HiBars3CenterLeft } from "react-icons/hi2";
import "aos/dist/aos.css";
import { useSelector } from "react-redux";
import { FaBars } from "react-icons/fa";


const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // AddToCart======
  const [AddtoCartShow, setMyAddtoCartShow] = useState(false);
  const AddToCartBTN = () => {
    setMyAddtoCartShow(!AddtoCartShow);
  };

  const AddtoCart = useSelector((state) => state.AddtoCart.value);
  // AddToCart======
  // handelUSRBTN
  const [ Show ,Setshow] = useState(false)
  const handelUSRBTN = ()=>{
    Setshow(!Show)
  }
  // handelUSRBTN
  // bar===
  const [open, setOpen] = useState(false);
  const handelBarBtn = ()=>{
    setOpen(!open)
  }
  // bar===
  return (
    <>
      <div className={`p-5 sticky top-0 z-50 bg-white shadow-xs`}>
        <Container>      
           <Flex className={" flex justify-evenly"}>
            <div className="mt-3">
              <Link to="/">
                <Image ImgSrc={logo} AltSrc={"logo"} />
              </Link>
            </div>
          {/* Leptope menu=== */}
           <div className="hidden md:block">
             <div className=" flex-col pt-3 md:flex-row flex gap-2.5">
              <ul >
                <Link to={"/"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    HOME
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Shop"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    SHOP
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Blog"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    BLOG
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Pages"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    PAGES
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/About"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    ABOUT
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Contact"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    CONTACT
                  </li>
                </Link>
              </ul>
            </div>
           </div>
           <div className="hidden md:block">
             <div className="flex-col mt-3 md:flex-row flex gap-3 ">
              <a href="#">
                <IoIosSearch className="text-base text-[20px]" />
              </a>
              <a href="#">
                <FaRegUser onClick={handelUSRBTN} className="text-base text-[20px]" />
                {/* ==show== */}
                 {Show && (
                <div className=" absolute top-20 right-70 bg-[#FFF6F2] rounded-[10px] text-black w-[200px] shadow-md z-10">
                  <p className="py-2 px-4 hover:bg-gray-300 cursor-pointer">
                    My Account
                  </p>
                  <p className="py-2 px-4 hover:bg-gray-300 cursor-pointer">
                    Log Out
                  </p>
                </div>
              )}
              {/* ==show== */}
              </a>
              <a href="#">
                <FaRegHeart
                  onClick={AddToCartBTN}
                  className=" cursor-pointer text-base text-[20px]"
                />
                {/* AddToCart========= */}
                {AddtoCartShow && (
                  <div className="bg-[#FFF6F2] md:h-[250px] md:w-[550px] rounded-2xl absolute md:top-20 md:right-10 shadow-lg overflow-hidden">
                    {/* Header===== */}
                    <h1 className="text-2xl text-black font-semibold uppercase text-center py-3 border-b border-gray-700">
                      Your Cart
                    </h1>

                    {/* Cart Body==== */}
                    <div className="p-4 bg-white rounded-b-2xl">
                      {/* Table Header==== */}
                      <div className="grid grid-cols-4 font-semibold text-gray-700 text-sm border-b pb-2">
                        <h5>Product</h5>
                        <h5>Price</h5>
                        <h5>Qty</h5>
                        <h5>Total</h5>
                      </div>

                      {/* Cart Items==== */}
                      <div className="max-h-[150px] overflow-y-auto mt-3">
                        {AddtoCart.map((item, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-4 items-center gap-3 py-2 border-b last:border-none text-sm">
                            {/* Product Image + Title==== */}
                            <div className="flex items-center gap-2">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-10 h-10 object-contain rounded-md border"
                              />
                              <span className="truncate w-[100px]">
                                {item.title}
                              </span>
                            </div>

                            {/* Price==== */}
                            <span className="text-gray-700">${item.price}</span>

                            {/* Quantity====== */}
                            <span className="text-gray-700">
                              x {item.quantity}
                            </span>

                            {/* Total===== */}
                            <span className="font-semibold text-gray-900">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {/* AddToCart===== */}
              </a>
              <a href="#">
                <IoIosNotificationsOutline className="text-base text-[20px]" />
              </a>
              <a href="#">
                <HiBars3CenterLeft className="text-base text-[20px]" />
              </a>
            </div>
           </div>
          {/* Leptope menu=== */}
          {/* Mobile menu===== */}
          <div className="md:hidden">
            <FaBars onClick={handelBarBtn} className=" text-3xl" />
            {open && (
              <>
               <div className=" absolute left-0 top-20 flex-col pt-3 md:flex-row flex gap-2.5 bg-red-100 w-full   ">
              <ul >
                <Link to={"/"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    HOME
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Shop"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    SHOP
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Blog"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    BLOG
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Pages"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    PAGES
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/About"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    ABOUT
                  </li>
                </Link>
              </ul>
              <ul>
                <Link to={"/Contact"}>
                  <li className="font-HeaderText font-medium text-sm text-HeadrColor hover:text-teal-500 duration-1000">
                    CONTACT
                  </li>
                </Link>
              </ul>
            </div>
            
              </>
            )}
          </div>
          {/* Mobile menu===== */}
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
