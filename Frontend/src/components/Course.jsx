import React from 'react'
import Cards from "./Cards"
import list from "../assets/list.json";

function Course() {
  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-28 item-center justify-center text-center">
          <h1 className="text-2xl  md:text-4xl">We are delighted to have you {" "} <span className="text-pink-500">here!:)</span> </h1> 
          <p className="mt-12">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Nisi obcaecati, id sed rem architecto dignissimos rerum maiores? Eveniet,
             assumenda expedita ullam ratione iste impedit.
              Dolores porro perspiciatis ipsa nam officia?</p>
              <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 mt-6">Back</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 mt-5 mb-5 ">

            {
                list.map((item)=>(
                  <Cards key={item.id} item={item}/>
                ))
            }
        </div>
    </div>
    </>
  )
}

export default Course