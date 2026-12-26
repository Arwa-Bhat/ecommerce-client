import React from "react";
import { useForm } from "react-hook-form";
// import { login, testService } from "../services/auth-Service";
// import { Ecommerce_Auth_Token } from "../constants/storageName";
import { NavLink } from "react-router";
import { ECommerce_Auth_Token } from "../constants/storageNames";
import { login } from "../services/auth-service";

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm();
  const handleLogin = async (formData) => {
    
     console.log('dataaaa',formData);
    const response = await login(formData);
    const token = response.data.value;
    console.log('tokennnn',token)
    localStorage.setItem(ECommerce_Auth_Token,token);
  };

  const testClick = async ()=>{
    const response = await testService();
    console.log(response)
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-500 mt-2">Log in to your account</p>
          </div>
          <form
            className="space-y-5"
            action=""
            onSubmit={handleSubmit(handleLogin)}
          >
            <div>
              <label
                htmlFor="userName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                {...register("email", {
                  required: {
                    value: true,
                    message: "email is required",
                  },
                })}
              />
              {errors?.email && (
                <span style={{ color: "red" }}>{errors?.email?.message}</span>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                {...register("password", {
                  required: "Password is required",
                })}
              />
              {errors?.password && (
                <span style={{ color: "red" }}>
                  {errors?.password?.message}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <NavLink
                to="/forgot-password"
                className="text-black hover:underline"
              >
                Forgot Password?
              </NavLink>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Log In
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Don't have an account?{" "}
            <NavLink
              to="/register"
              className="font-semibold text-black hover:underline"
            >
              Sign Up
            </NavLink>
          </p>
        </div>
      </div>

    </>
  );
};

export default Login;
