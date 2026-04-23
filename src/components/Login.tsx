import { useState } from "react";
import google from "../assets/svg/google-color-icon (1).svg"
import { Eye, EyeClosed } from "lucide-react";
export const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
      <div className="w-full max-w-md bg-[#1E293B] p-8 rounded-2xl text-white shadow-lg">
        {/* Heading */}
        <h2 className="text-center text-2xl font-semibold mb-6">
          {isLogin ? "Sign in to WanderLust" : "Create your account"}
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-4">
          
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="bg-[#0F172A] p-3 rounded-lg outline-none placeholder-gray-400"
            />
          )}

          <input
            type="text"
            placeholder="Username or Email"
            className="bg-[#0F172A] p-3 rounded-lg outline-none placeholder-gray-400"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="bg-[#0F172A] p-3 rounded-lg w-full outline-none placeholder-gray-400"
            />
            {showPassword ? (
              <EyeClosed
                className="absolute right-3 top-3 cursor-pointer text-gray-400"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <Eye
                className="absolute right-3 top-3 cursor-pointer text-gray-400" onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="bg-[#0F172A] p-3 rounded-lg outline-none placeholder-gray-400"
            />
          )}

          {/* Button */}
          <button
            type="submit"
            className="bg-gray-200 text-black py-3 rounded-lg font-semibold mt-2 hover:bg-gray-300 transition"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm mt-5 text-gray-300">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            {isLogin ? "Sign up now" : "Log in"}
          </span>
        </p>

        {/* Google Button (no border now) */}
        <button className="mt-5 flex items-center justify-center gap-3 bg-[#0F172A] py-3 rounded-lg hover:bg-[#020617] transition">
          <img
            src={google}
            alt="google"
            className="w-5 h-5"
          />
          <span className="text-gray-200">Continue with Google</span>
        </button>

      </div>
    </div>
  );
};