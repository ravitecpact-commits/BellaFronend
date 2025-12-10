// import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { axiosInstance, setInstanceToken } from "../../lib/axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";
import { useAuth } from "../../AuthContext";

export const inputGradientStyle = {
  background:
    "linear-gradient(90deg, rgba(115, 115, 115, 0.2) 0%, rgba(217, 217, 217, 0.2) 100%)",
  border: "1px solid transparent",
  borderRadius: "0.5rem",
  backgroundImage:
    "linear-gradient(to right, #737373, #737373), linear-gradient(to right, #ffffff, #ffffff00)",
  backgroundOrigin: "border-box",
  backgroundClip: "padding-box, border-box",
  placeholder: {
    color: "#999",
  },
  color: "white",
  fontSize: "1.2rem",
  padding: "0.5rem",
  outline: "none",
};
const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false); // Prevent double navigation

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const navigate = useNavigate();
  const {setUser} = useAuth();

  // const handleFormSubmit = async (data) => {
  //   console.log("Login Data:", data);
  // };


  const handleFormSubmit = async (data) => {
    try {
      setIsLoading(true);
      
      // Call login API with email
      console.log("Logging in with email:", data.email);
      const response = await axiosInstance.post("/auth/login", { email: data.email });
      console.log("Login response:", response);
      
      // If we get here, the API call was successful (no error thrown)
      // Handle response data - axios interceptor may return data directly or nested
      const responseData = response?.data || response;
      
      if (responseData) {
        console.log("Login successful, response data:", responseData);
        
        // Save user data
        setUser(responseData);
        localStorage.setItem("userdata", JSON.stringify(responseData));
        
        // Save sessionId if available (check multiple possible locations)
        const sessionId = responseData?.sessionId || responseData?.user?.sessionId || responseData?.data?.sessionId;
        if (sessionId) {
          localStorage.setItem('sessionid-bella', sessionId);
        }
        
        // Save and set token if available (check multiple possible locations)
        const token = responseData?.token || responseData?.data?.token;
        if (token) {
          setInstanceToken(token);
        }
        
        // Automatically accept disclaimer for logged-in users
        localStorage.setItem('disclaimer-accepted', 'true');
        
        // Show success message
        toast.success("Login successful!");
        
        // Prevent double navigation - only navigate once
        if (!hasNavigated) {
          setHasNavigated(true);
          // Use replace: true to prevent adding to history and avoid double redirects
          navigate("/", { replace: true });
        }
      } else {
        // Response received but no data
        console.log("Login response received but no data");
        toast.error("Invalid response from server. Please try again.");
      }
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      
      // Reset navigation guard on error
      setHasNavigated(false);
      
      // Handle errors
      const errorMessage = error.response?.data?.message || error.message || "Login failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="absolute left-[50%] z-40 flex-1 w-full md:w-3/5 h-full gap-2 -translate-x-1/2 top-[70%] md:top-[50%] -translate-y-1/2 space-y-4 text-white scale-[0.85]"
    >
      <h1 className="text-4xl font-semibold">Login</h1>
      <p className="text-white/70 ms-[0.15rem]">
        Welcome back to your friendly Be-lla! Please login to your account.
      </p>

      <div className="mt-10 space-y-5">
        {/* Email Field */}
        <div className="relative">
          <label className="block mb-2">Email</label>
          <input
            {...register("email")}
            style={inputGradientStyle}
            type="email"
            className="w-full"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="absolute text-sm text-red-500 -bottom-5">{errors.email.message}</p>
          )}
        </div>
      </div>

      <p className="text-[#888888] text-sm pt-4">
        By Continuing, you agree to our {" "}
        <a href="/about-us" target="_blank" className="text-[#6BC0E8] cursor-pointer hover:underline">Terms of Use</a> & {" "}
        <a href="/privacy-policy" target="_blank" className="text-[#6BC0E8] cursor-pointer hover:underline">Privacy Policy</a>
      </p>

      <button
        type="submit"
        className="w-full p-3 mt-5 transition-all duration-150 delay-100 border rounded-md "
        disabled={isLoading}
        style={{
          background:
            "linear-gradient(90deg, #5BD7A9 0%, #65C7DD 27.5%, #86A7FA 70.5%, #CC84FF 100%)",
        }}
      >
        {isLoading ? "Loading..." : "Login"}
      </button>
      <p className="mt-4 text-sm text-center">
        Don&apos;t have a Account? <Link to="/signup" className="text-[#6BC0E8] cursor-pointer hover:underline">{" "} Sign-Up</Link>
      </p>
    </form>
  );
};

export default LoginForm;
