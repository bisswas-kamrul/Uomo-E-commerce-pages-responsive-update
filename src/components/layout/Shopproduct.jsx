import React, { useEffect, useState } from "react";
import Container from "../Container";
import Image from "../Image";
import our from "../../assets/our.png";
import our1 from "../../assets/our-1.png";
import shopic3 from "../../assets/shoppic-3.jpg";
import shopic4 from "../../assets/shoppic-4.jpg";
import shopic5 from "../../assets/product_4.jpg";
import Flex from "../Flex";
import Bage from "../Bage";
import { FaStar } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import { useDispatch } from "react-redux";
import { adToCrat } from "../../AddTocartFolder/AddtoCart";

const Shopproduct = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  // my api=====
  const [MyProduct, SetMyProduct] = useState([]);
  useEffect(() => {
    async function all() {
      const data = await axios.get("https://fakestoreapi.com/products");
      SetMyProduct(data.data);
    }
    all();
  }, []);
  // my api=====
  //  my creatapi====
  const [Myapi, SetMyapi] = useState([]);
  useEffect(() => {
    async function allapi() {
      const data = await axios.get("/ApiMycreact/Apicreact.json");
      SetMyapi(data.data);
    }
    allapi();
  }, []);
  // my creactapi=====
  const dispatch = useDispatch();
  return (
    <>
      <div className="mt-20">
        <Container>
          <Slider {...settings}>
            {MyProduct.map((item) => (
              <div key={item.id} className="px-3">
                <div className=" relative group overflow-hidden px-2">
                  {/* <Image ImgSrc={our} AltSrc={"our"} /> */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[250px] object-contain"
                  />
                  <h1>{item.title.slice(0, 40)}</h1>
                  <p>${item.price}</p>
                  <Bage
                    text={"20%"}
                    className={"absolute right-5 top-2 bg-red-500"}
                  />
                  <div
                    onClick={() =>
                      dispatch(
                        adToCrat({
                          id: item.id,
                          title: item.title,
                          price: item.price,
                          quantity: 1,
                          image: item.image,
                        })
                      )
                    }
                    className=" absolute cursor-pointer bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                  transition-all duration-1000 ease-in-out">
                    add to card
                  </div>
                </div>
              </div>
            ))}
            {/* <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={our} AltSrc={"our"} />
              <Bage
                text={"20%"}
                className={"absolute right-5 top-2 bg-red-500"}
              />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div>
            <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={our1} AltSrc={"our-1"} />
              <Bage
                text={"10%"}
                className={"absolute right-5 top-2 bg-green-500"}
              />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div>
            <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={shopic3} AltSrc={"shoppic-3"} />
              <Bage text={"50%"} className={"absolute right-5 top-2"} />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div>
            <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={shopic4} AltSrc={"shoppic-4"} />
              <Bage
                text={"40%"}
                className={"absolute right-5 top-2 bg-pink-500"}
              />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div>
            <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
              <Bage
                text={"30%"}
                className={"absolute right-5 top-2 bg-teal-500"}
              />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div>
            <div className=" relative group overflow-hidden px-2">
              <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
              <Bage
                text={"35%"}
                className={"absolute right-5 top-2 bg-yellow-500"}
              />
              <div
                className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                add to card
              </div>
            </div> */}
          </Slider>
          {/* <Flex className={"flex gap-x-5 justify-between"}>
            <div className="h-[130px] w-[215px] bg-white shadow-xs">
              <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
              <h6 className={"font-HeaderText text-base"}>
                Cropped Faux Leather Jacket
              </h6>
              <p className={"text-base font-HeaderText"}>$ 29</p>
              <del className={"text-base font-HeaderText"}>$ 29</del>
              <div className="flex gap-2 items-center ">
                <FaStar className={"text-yellow-500 text-[15px] "} />
                <FaStar className={"text-yellow-500 text-[15px] "} />
                <FaStar className={"text-yellow-500 text-[15px] "} />
                <FaStar className={"text-yellow-500 text-[15px] "} />
                <FaStar className={"text-yellow-500 text-[15px] "} />
                <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
              </div>
            </div>
            <div className="h-[130px] w-[215px] bg-white shadow-xs">
              <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
              <h6 className={"font-HeaderText text-base"}>Calvin Shorts</h6>
              <del className={"text-base font-HeaderText"}>$ 62</del>
              <p className={"text-base font-HeaderText"}>$ 62</p>
              <div className="flex gap-2 items-center">
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
              </div>
            </div>
            <div className="h-[130px] w-[215px] bg-white shadow-xs">
              <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
              <h6 className={"font-HeaderText text-base"}>Kirby T-Shirt</h6>
              <del className={"text-base font-HeaderText"}>$ 17</del>
              <p className={"text-base font-HeaderText"}>$ 17</p>
              <div className="flex gap-2 items-center">
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
              </div>
            </div>
            <div className="h-[130px] w-[215px] bg-white shadow-xs">
              <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
              <h6 className={"font-HeaderText text-base"}>Cableknit Shawl</h6>
              <p className={"text-base font-HeaderText"}>$ 129</p>
              <del className={"text-base font-HeaderText"}>$ 129</del>
              <div className="flex gap-2 items-center">
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
              </div>
            </div>
            <div className="h-[130px] w-[215px] bg-white shadow-xs">
              <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
              <h6 className={"font-HeaderText text-base"}>Colorful Jacket</h6>
              <del className={"text-base font-HeaderText"}>$ 29</del>
              <p className={"text-base font-HeaderText"}>$ 29</p>
              <div className="flex gap-2 items-center">
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <FaStar className={"text-yellow-500 text-[15px]"} />
                <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
              </div>
            </div>
          </Flex> */}
          <div className="mt-20">
            <Slider {...settings}>
              {Myapi.map((item) => (
                <div key={item.id} className="px-3">
                  <div className=" relative group overflow-hidden px-2">
                    {/* <Image ImgSrc={our} AltSrc={"our"} /> */}
                    <img
                      src={item.images}
                      alt={item.title}
                      className="w-full h-[250px] object-contain"
                    />
                    <h1>{item.title.slice(0, 40)}</h1>
                    <p>${item.price}</p>
                    <Bage
                      text={"20%"}
                      className={"absolute right-5 top-2 bg-red-500"}
                    />
                    <div
                      onClick={() =>
                        dispatch(
                          adToCrat({
                            id: item.id,
                            title: item.title,
                            price: item.price,
                            quantity: 1,
                            image: item.images,
                          })
                        )
                      }
                      className=" absolute cursor-pointer bottom-5 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                      add to card
                    </div>
                  </div>
                </div>
              ))}
              {/* <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={our} AltSrc={"our"} />
                <Bage
                  text={"20%"}
                  className={"absolute right-5 top-2 bg-red-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={our1} AltSrc={"our-1"} />
                <Bage
                  text={"10%"}
                  className={"absolute right-5 top-2 bg-green-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic3} AltSrc={"shoppic-3"} />
                <Bage text={"50%"} className={"absolute right-5 top-2"} />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic4} AltSrc={"shoppic-4"} />
                <Bage
                  text={"40%"}
                  className={"absolute right-5 top-2 bg-pink-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
                <Bage
                  text={"30%"}
                  className={"absolute right-5 top-2 bg-teal-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
                <Bage
                  text={"35%"}
                  className={"absolute right-5 top-2 bg-yellow-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div> */}
            </Slider>
            {/* <Flex className={"flex gap-5 justify-between"}>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>
                  Cropped Faux Leather Jacket
                </h6>
                <del className={"text-base font-HeaderText"}>$ 29</del>
                <div className="flex gap-2 items-center ">
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Calvin Shorts</h6>
                <del className={"text-base font-HeaderText"}>$ 62</del>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Kirby T-Shirt</h6>
                <del className={"text-base font-HeaderText"}>$ 17</del>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Cableknit Shawl</h6>
                <del className={"text-base font-HeaderText"}>$ 129</del>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Colorful Jacket</h6>
                <del className={"text-base font-HeaderText"}>$ 29</del>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
            </Flex> */}
          </div>
          <div className="mt-20">
            <Slider {...settings}>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={our} AltSrc={"our"} />
                <Bage
                  text={"20%"}
                  className={"absolute right-5 top-2 bg-red-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={our1} AltSrc={"our-1"} />
                <Bage
                  text={"10%"}
                  className={"absolute right-5 top-2 bg-green-500"}
                />
                <div
                  className=" absolute  bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic3} AltSrc={"shoppic-3"} />
                <Bage text={"50%"} className={"absolute right-5 top-2"} />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic4} AltSrc={"shoppic-4"} />
                <Bage
                  text={"40%"}
                  className={"absolute right-5 top-2 bg-pink-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
                <Bage
                  text={"30%"}
                  className={"absolute right-5 top-2 bg-teal-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
              <div className=" relative group overflow-hidden px-2">
                <Image ImgSrc={shopic5} AltSrc={"shoppic-5"} />
                <Bage
                  text={"35%"}
                  className={"absolute right-5 top-2 bg-yellow-500"}
                />
                <div
                  className=" absolute bottom-2 left-6 h-[50px] w-[170px] bg-white shadow-xs text-center text-base pt-2 uppercase  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 
                    transition-all duration-1000 ease-in-out">
                  add to card
                </div>
              </div>
            </Slider>
            <Flex className={"flex-col md:flex-row flex gap-5 justify-between"}>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>
                  Cropped Faux Leather Jacket
                </h6>
                <p className={"text-base font-HeaderText"}>$ 29</p>
                <div className="flex gap-2 items-center ">
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <FaStar className={"text-yellow-500 text-[15px] "} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Calvin Shorts</h6>
                <p className={"text-base font-HeaderText"}>$ 62</p>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Kirby T-Shirt</h6>
                <p className={"text-base font-HeaderText"}>$ 17</p>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Cableknit Shawl</h6>
                <p className={"text-base font-HeaderText"}>$ 129</p>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
              <div className="h-[130px] w-[215px] bg-white shadow-xs">
                <p className={`font-HeaderText text-base pt-4`}>Dresses</p>
                <h6 className={"font-HeaderText text-base"}>Colorful Jacket</h6>
                <p className={"text-base font-HeaderText"}>$ 29</p>
                <div className="flex gap-2 items-center">
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <FaStar className={"text-yellow-500 text-[15px]"} />
                  <h6 className=" text-[15px] font-HeaderText">8k+ reviews</h6>
                </div>
              </div>
            </Flex>
          </div>
          <div className="mt-20">
            <h5 className="md:text-center font-HeaderText">
              SHOWING 36 of 497 items
            </h5>
            <div className="bg-gradient-to-r from-black  to-white shadow-sm rounded-2xl md:ml-[450px] mt-[10px] h-[10px]  w-[300px]"></div>
            <button className="h-[40px] w-[120px] bg-black rounded-[10px] md:ml-[500px] text-white uppercase mt-[10px]">
              Show more
            </button>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Shopproduct;
