import React from "react";
import Flex from "../Flex";
import Container from "../Container";

const categories = [
  { name: "StayHome", w: "w-18" },
  { name: "New In", w: "w-12" },
  { name: "Jackets", w: "w-12" },
  { name: "Hoodies", w: "w-14" },
  { name: "Men", w: "w-5" },
  { name: "Women", w: "w-12" },
  { name: "Trousers", w: "w-12" },
  { name: "Accessories", w: "w-12" },
  { name: "Shoes", w: "w-12" },
];

const Shopbennar = () => {
  return (
    <div
      className="h-[250px] md:h-[400px] w-full relative bg-center bg-cover"
      style={{ backgroundImage: `url("/img/shop-banner.jpg")` }}
    >
      <Container>
        {/* Banner Title */}
        <h1 className="text-3xl md:text-7xl text-white font-bold text-center md:text-center md:pt-[120px] font-ShopTBennarText">
          Jackets & Coats
        </h1>

        {/* Category Menu */}
        <Flex className="flex-wrap justify-center md:justify-start gap-4 md:gap-6 mt-4 md:mt-6 md:pl-[250px]">
          {categories.map((cat, idx) => (
            <div key={idx} className="group inline-block relative">
              <h4 className="font-ShopTBennarText font-medium text-white text-base cursor-pointer">
                {cat.name}
              </h4>
              <div
                className={`h-1 w-0 bg-teal-600 transition-all duration-500 group-hover:${cat.w} absolute bottom-0 left-0`}
              ></div>
            </div>
          ))}
        </Flex>
      </Container>
    </div>
  );
};

export default Shopbennar;
