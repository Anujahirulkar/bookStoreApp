import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* About Content */}
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-6 mt-28 mb-16">
        
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          About <span className="text-pink-500">BookStore</span>
        </h1>

        <p className="mt-8 text-center text-gray-600 dark:text-gray-300 leading-relaxed">
          BookStore is a modern online platform designed for book lovers,
          learners, and knowledge seekers. We aim to provide high-quality books
          across various categories to help readers grow intellectually and
          professionally.
        </p>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          
          <div className="border rounded-lg p-6 shadow-md dark:border-gray-600 dark:bg-slate-800">
            <h3 className="text-xl font-semibold text-pink-500 mb-2">
               Our Collection
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Fiction, non-fiction, academic books, programming guides,
              self-development, and much more — all in one place.
            </p>
          </div>

          <div className="border rounded-lg p-6 shadow-md dark:border-gray-600 dark:bg-slate-800">
            <h3 className="text-xl font-semibold text-pink-500 mb-2">
               Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To make reading easy, affordable, and accessible for everyone
              while promoting lifelong learning.
            </p>
          </div>

          <div className="border rounded-lg p-6 shadow-md dark:border-gray-600 dark:bg-slate-800">
            <h3 className="text-xl font-semibold text-pink-500 mb-2">
               Why Choose Us
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Clean UI, dark mode support, curated content, and a reader-first
              approach make BookStore special.
            </p>
          </div>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default About;
