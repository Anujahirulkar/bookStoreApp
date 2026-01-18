import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const onSubmit = (data) => {
    console.log("Signup Data 👉", data);
  };

  return (
    <div className="flex h-screen items-center justify-center
                    bg-gray-100 dark:bg-slate-900">
      <div
        className="relative w-[400px] rounded-md p-6 shadow-lg
                   bg-white text-black
                   dark:bg-slate-800 dark:text-white
                   border border-gray-300 dark:border-gray-600"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          
          {/* Close */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="absolute top-3 right-3 text-2xl
                       text-gray-600 hover:text-black
                       dark:text-gray-300 dark:hover:text-white"
          >
            ✕
          </button>

          <h3 className="text-2xl font-bold mb-4
                         text-gray-800 dark:text-white">
            Signup
          </h3>

          {/* Name */}
          <div className="mt-3 space-y-1">
            <label className="text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 rounded-md outline-none
                         border border-gray-300
                         text-gray-800 placeholder-gray-400
                         dark:border-gray-600
                         dark:bg-slate-700 dark:text-white
                         dark:placeholder-gray-400"
              {...register("name", { required: "This field is required" })}
            />
            {errors.name && (
              <span className="text-sm text-red-500">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="mt-3 space-y-1">
            <label className="text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-md outline-none
                         border border-gray-300
                         text-gray-800 placeholder-gray-400
                         dark:border-gray-600
                         dark:bg-slate-700 dark:text-white
                         dark:placeholder-gray-400"
              {...register("email", { required: "This field is required" })}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="mt-3 space-y-1">
            <label className="text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-md outline-none
                         border border-gray-300
                         text-gray-800 placeholder-gray-400
                         dark:border-gray-600
                         dark:bg-slate-700 dark:text-white
                         dark:placeholder-gray-400"
              {...register("password", { required: "This field is required" })}
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center mt-5">
            <button
              type="submit"
              className="bg-pink-500 text-white px-4 py-2 rounded-md
                         hover:bg-pink-700 duration-200"
            >
              Signup
            </button>

            <p className="text-sm text-gray-600 dark:text-gray-300">
              Have account?{" "}
              <Link
                to="/"
                className="underline text-blue-500 hover:text-blue-700"
              >
                Login
              </Link>
            </p>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Signup;
