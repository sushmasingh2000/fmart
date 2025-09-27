import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import log from "../../../assets/login.png"
import { useNavigate } from "react-router-dom";

const SignIn = () => {
    const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate()

    return (
        <div className="min-h-screen flex">
            <div className="hidden md:flex w-1/2  flex-col justify-between">
                <img
                    src={log}
                    alt="Shopping Banner"
                    className="w-full h-auto object-contain"
                />
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center items-center relative px-6">
                <div className="absolute top-6 right-6">
                    <button className="bg-black text-white px-4 py-2 rounded-md text-sm">
                        Back To Home
                    </button>
                </div>

                <div className="w-full max-w-md p-8 border rounded-md shadow-sm bg-white">
                    <h2 className="text-2xl font-bold mb-1 text-gray-800">SignIn in to FMART</h2>
                    <p className="text-sm text-gray-500 mb-6">Enter your detail below</p>
                    <input
                        type="text"
                        placeholder="Email/Mobile"
                        className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="w-full px-4 py-3 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute top-3.5 right-3 text-gray-500 cursor-pointer"
                        >
                            {showPassword ? <FaEye /> : <FaEyeSlash />}
                        </span>
                    </div>
                 
                    <button className="w-full bg-orange-500 text-white font-semibold py-3 rounded-md mt-6 hover:bg-orange-600 transition">
                        Sign In
                    </button>
                    
                    <div className="text-center text-sm mt-4 text-gray-500">
                       Login
                        <span className="text-black font-medium cursor-pointer hover:underline" onClick={() => navigate("/login")}/>
                    </div>

                    <button className="w-full text-sm mt-4 bg-gray-100 py-2 rounded-md text-gray-700 hover:bg-gray-200 transition">
                        Forgot Password
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
