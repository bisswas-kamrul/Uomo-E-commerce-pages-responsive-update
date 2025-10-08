import React from "react";
import Container from "../Container";

const Contactus = () => {
  return (
    <div className="bg-white mt-20 py-16">
      <Container>
        {/* Heading */}
        <h1 className="font-HeaderText font-bold text-2xl text-HeadrColor uppercase mb-10 text-center md:text-left">
          Contact Us
        </h1>

        {/* Google Map */}
        <div className="w-full flex justify-center md:justify-start">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747160.54558576!2d87.70292927714281!3d23.48438724738814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30adaaed80e18ba7%3A0xf2d28e0c4e1fc6b!2sBangladesh!5e0!3m2!1sen!2sbd!4v1752928159578!5m2!1sen!2sbd"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
            className="w-full md:w-[1170px] rounded-lg shadow-md"
          ></iframe>
        </div>

        {/* Get In Touch */}
        <h1 className="font-HeaderText font-bold text-2xl text-HeadrColor uppercase mt-20 mb-8 text-center md:text-left">
          Get In Touch
        </h1>

        <form className="flex flex-col items-center md:items-start gap-5">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full md:w-[700px] h-12 px-4 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="text"
            placeholder="Subject"
            className="w-full md:w-[700px] h-12 px-4 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <textarea
            placeholder="Your Message"
            className="w-full md:w-[700px] h-48 px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          ></textarea>
          <button className="w-full md:w-[350px] h-12 bg-black text-white uppercase font-bold rounded hover:bg-gray-800 transition">
            Submit
          </button>
        </form>
      </Container>
    </div>
  );
};

export default Contactus;
