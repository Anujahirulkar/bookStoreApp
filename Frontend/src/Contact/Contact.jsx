import React from "react";
import { useForm } from "react-hook-form";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
  });

  const onSubmit = (data) => {
    console.log("Contact Data 👉", data);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Contact Content */}
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-6 mt-28 mb-16">
        <div className="flex justify-center">
          <div
            className="w-full max-w-md border border-gray-300 dark:border-gray-600
                       shadow-lg p-6 rounded-md bg-white dark:bg-slate-800
                       dark:text-white"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <h3 className="font-bold text-2xl mb-4 text-center">
                Contact <span className="text-pink-500">Us</span>
              </h3>

              {/* Name */}
              <div className="mt-3 space-y-1">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border rounded-md outline-none
                             dark:bg-slate-700 dark:border-white"
                  {...register("name", {
                    required: "This field is required",
                  })}
                />
                {errors.name && (
                  <span className="text-sm text-red-500">
                    {errors.name.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="mt-3 space-y-1">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border rounded-md outline-none
                             dark:bg-slate-700 dark:border-white"
                  {...register("email", {
                    required: "This field is required",
                  })}
                />
                {errors.email && (
                  <span className="text-sm text-red-500">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="mt-3 space-y-1">
                <label>Message</label>
                <textarea
                  placeholder="Enter your message"
                  rows="3"
                  className="w-full px-4 py-2 border rounded-md outline-none
                             dark:bg-slate-700 dark:border-white resize-none"
                  {...register("message", {
                    required: "This field is required",
                  })}
                />
                {errors.message && (
                  <span className="text-sm text-red-500">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-center mt-5">
                <button
                  type="submit"
                  className="bg-pink-500 text-white rounded-md px-6 py-2
                             hover:bg-pink-700 duration-200"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Contact;
