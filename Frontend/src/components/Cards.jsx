import React from 'react'

function Cards({ item }) {
  return (
    <div className="h-full">
      <div className="card bg-base-100 h-full shadow-sm flex flex-col hover:scale-105 duration-200 ">

        {/* Image */}
        <figure className="h-48">
          <img
            src={item.image}
            alt="Book"
            className="h-full w-full object-cover"
          />
        </figure>

        {/* Body */}
        <div className="card-body flex flex-col">

          {/* Title */}
          <h2 className="card-title line-clamp-2">
            {item.name}
            <div className="badge badge-secondary mx-2">
              {item.category}
            </div>
          </h2>

          {/* Description */}
          <p className="line-clamp-3">{item.title}</p>

          {/* Bottom section */}
          <div className="card-actions mt-auto flex justify-between items-center">
            <div className="badge badge-outline">
              ${item.price}
            </div>
            <div className="cursor-pointer px-3 py-1 rounded-full border hover:bg-pink-500 hover:text-white duration-200">
              Buy Now
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cards
