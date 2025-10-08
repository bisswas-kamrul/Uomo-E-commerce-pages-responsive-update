import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Countdown from "react-countdown";

const See = () => {
  const targetDate = new Date("2028-01-26T23:59:59");

  const renderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span>🎉 Time's up!</span>;
    } else {
      return (
        <>
         <Flex className={" flex gap-x-5 md:mt-[150px]"}>
            <div className="">
              <h5
                className={
                  "md:pl-[100px] font-HeaderText font-normal text-HeadrColor uppercase"
                }>
                {days} :
              </h5>
              <h6
                className={
                  "md:pl-[100px] font-HeaderText font-medium text-HeadrColor uppercase"
                }>
                DAYS
              </h6>
            </div>
            <div className="">
              <h5
                className={
                  "font-HeaderText font-normal text-HeadrColor uppercase"
                }>
                {hours} :
              </h5>
              <h6
                className={
                  "font-HeaderText font-medium text-HeadrColor uppercase"
                }>
                HOURS
              </h6>
            </div>
            <div className="">
              <h5
                className={
                  "font-HeaderText font-normal text-HeadrColor uppercase "
                }>
                {minutes} :
              </h5>
              <h6
                className={
                  "font-HeaderText font-medium text-HeadrColor uppercase"
                }>
                MINS
              </h6>
            </div>
            <div className="">
              <h5
                className={
                  "font-HeaderText font-normal text-HeadrColor uppercase md:leading-[30px]"
                }>
                {seconds} 
              </h5>
              <h6
                className={
                  "font-HeaderText font-medium text-HeadrColor uppercase"
                }>
                SEC
              </h6>
            </div>
          </Flex>
        </>       
      );
    }
  };
  return (
    <>
      <div className="h-[180px]  bg-no-repeat bg-center bg-cover mt-20 md:h-[450px]  m-auto md:bg-no-repeat md:bg-center md:bg-cover" style={{backgroundImage:'url(/img/see.jpg)'}}>
        <Container>
          <div className="w-[240px] md:w-[580px]">
            <p
              className={
                "font-medium font-HeaderText text-sm text-VennarTextColor md:pt-[100px] md:pl-[133px]"
              }>
              -------DEAL OF THE WEEK
            </p>
            <h1
              className={
                "font-medium font-HeaderText text-4xl md:leading-16 text-HeadrColor md:pl-[133px]"
              }>
              Spring<span className={"font-bold"}> Collection</span>
            </h1>
            <h6
              className={
                "font-medium font-HeaderText text-HeadrColor md:pl-[133px] leading-6"
              }>
              SHOP NOW
            </h6>
          </div>
           <Countdown date={targetDate} renderer={renderer} />
                    
        </Container>
      </div>
    </>
  );
};

export default See;
