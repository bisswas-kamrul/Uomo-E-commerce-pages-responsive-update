import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import about from "../../assets/about-2.jpg";
import brant1 from "../../assets/brand1.png";
import brant2 from "../../assets/brand2.png";
import brant3 from "../../assets/brand3.png";
import brant4 from "../../assets/brand4.png";
import brant5 from "../../assets/brand5.png";
import Slider from "react-slick";

const Aboutumo = () => {
  const settings = {
    autoplay: true,
    autoplaySpeed: 1500,
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white mt-20 py-16">
      <Container>
        {/* Heading */}
        <h1 className="font-HeaderText font-bold text-2xl text-HeadrColor uppercase mb-10 text-center md:text-left">
          About Uomo
        </h1>

        {/* About Section */}
        <Flex className="flex-col md:flex-row gap-8 md:gap-16">
          <div className="md:w-1/2">
            <Image ImgSrc={about} AltSrc="about-2" className="rounded-lg shadow-md" />
          </div>
          <div className="md:w-1/2 flex flex-col justify-center">
            <p className="text-base font-bold text-HeadrColor mb-2">The Company</p>
            <h4 className="text-[20px] font-medium text-HeadrColor leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet sapien dignissim a
              elementum. Sociis metus, hendrerit mauris id in. Quis sit sit ultrices tincidunt
              euismod luctus diam. Turpis sodales orci etiam phasellus lacus id leo. Amet turpis
              nunc, nulla massa est viverra interdum. Praesent auctor nulla morbi non posuere
              mattis. Arcu eu id maecenas cras.
            </h4>
          </div>
        </Flex>

        {/* Company Partners */}
        <p className="font-HeaderText text-2xl font-bold text-HeadrColor pt-16 mb-8 text-center md:text-left">
          Company Partners
        </p>
        <Slider {...settings} className="mt-10">
          {[brant1, brant2, brant3, brant4, brant5].map((brand, index) => (
            <div key={index} className="px-4">
              <Image ImgSrc={brand} AltSrc={`brand-${index + 1}`} className="mx-auto" />
            </div>
          ))}
        </Slider>
      </Container>
    </div>
  );
};

export default Aboutumo;
