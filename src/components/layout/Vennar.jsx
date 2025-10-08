import React from "react";
import Flex from "../Flex";
import Container from "../Container";
import Image from "../Image";
import bgmanpic from "../../assets/bg.png";

const Vennar = () => {
  return (
    <div
      className="w-full md:h-[800px] bg-no-repeat bg-center bg-cover relative"
      style={{ backgroundImage: `url("/img/Fast-vennar.jpg")` }}
    >
      <Container>
        <Flex className="flex-col md:flex-row items-center md:items-start gap-6">
          {/* Left Text Section */}
          <div className="w-full md:w-1/2 flex flex-col md:pl-[133px] md:pt-[100px]">
            <p className="text-sm font-HeaderText font-medium text-VennarTextColor mb-2">
              ------- NEW TREND
            </p>
            <h1 className="text-2xl md:text-4xl font-HeaderText leading-tight text-HeadrColor mb-2">
              SUMMER SALE STYLISH <span className="md:font-bold">WOMENS</span>
            </h1>
            <h6 className="text-base font-HeaderText font-medium text-HeadrColor">
              DISCOVER MORE
            </h6>
          </div>

          {/* Right Image Section */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start mt-10 md:mt-0">
            <Image
              ImgSrc={bgmanpic}
              AltSrc="bgmanpic"
              className="h-[500px] md:h-[695px] md:ml-[100px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Vennar;
