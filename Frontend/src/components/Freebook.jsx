import React from "react";
import Cards from "../components/Cards";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import list from "../assets/list.json";

function Freebook() {
  const filterData = list.filter(
    (data) => data.category === "free"
  );

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  console.log(filterData);

  return (
    <>
      {/* HEADING SECTION */}
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-10 mb-10">
       <div>
         <h1 className="font-bold text-xl p-2">
          Free offered Courses
        </h1>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          Blanditiis, autem culpa.
        </p>
       </div>
    

      {/* SLIDER SECTION */}
      <div className="mt-6 ">
        <Slider {...settings}>
          {filterData.map((item) => (
            <div key={item.id} className="px-3">
              <Cards item={item} />
            </div>
          ))}
        </Slider>
      </div>

        </div>
    </>
  );
}

export default Freebook;
