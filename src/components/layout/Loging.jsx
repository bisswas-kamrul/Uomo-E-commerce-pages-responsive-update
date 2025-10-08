import React, { useState } from "react";
import Container from "../Container";
import Flex from "../Flex";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="bg-gray-100 min-h-screen flex items-center">
      <Container>
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
          {/* Tabs */}
          <Flex className="justify-center gap-6 mb-8">
            <button
              className={`font-bold text-xl uppercase transition-all ${
                activeTab === "login"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400"
              }`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={`font-bold text-xl uppercase transition-all ${
                activeTab === "register"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400"
              }`}
              onClick={() => setActiveTab("register")}
            >
              Register
            </button>
          </Flex>

          {/* Forms */}
          {activeTab === "login" ? (
            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Email Address"
                className="h-12 w-full px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
              <input
                type="password"
                placeholder="Password"
                className="h-12 w-full px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button className="h-12 w-full bg-black text-white rounded uppercase font-bold hover:bg-gray-800 transition">
                Login
              </button>
            </form>
          ) : (
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Username"
                className="h-12 w-full px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="h-12 w-full px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
              <input
                type="password"
                placeholder="Password"
                className="h-12 w-full px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
              />
              <p className="text-sm text-gray-500">
                Your personal data will be used to support your experience
                throughout this website, manage access to your account, and for
                other purposes described in our privacy policy.
              </p>
              <button className="h-12 w-full bg-black text-white rounded uppercase font-bold hover:bg-gray-800 transition">
                Register
              </button>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Login;
