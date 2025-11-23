import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { GoChevronRight, GoChevronLeft  } from "react-icons/go";
import { MdZoomOutMap } from "react-icons/md";
import { useParams } from 'react-router-dom'
import { MAIN_URL } from "../api";
import api from "../api";



export default function CardDetailPage() {
    const [home, sethome] = useState([])
    const {id} = useParams()


    useEffect(function(){
        api.get(`home/${id}`)
        .then(res => {
            console.log(res.data)
            sethome(res.data)
        })
        .catch(err => {
            console.log(err.message)
        })
    }, [id])







    return(
       <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto mt-15">
      {/* Left section */}
      <div className="flex-1">
        {/* Image section */}
        <div className="relative rounded-xl overflow-hidden h-64 md:h-80 ">
            <img
                src={home.images?.[0] ? `${MAIN_URL}${home.images[0].image}` : "No image"}
                alt="Product"
                className="w-full h-full object-cover"
                    />
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold bg-white/70 px-2 rounded"><GoChevronLeft/></button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl font-bold bg-white/70 px-2 rounded"><GoChevronRight/></button>
            <button className="absolute bottom-3 right-3 bg-white p-1 rounded shadow text-sm"><MdZoomOutMap/></button>
        </div>




        {/* Title, cost, and date */}
        <div className="bg-gray-200 rounded-xl mt-4 p-4 relative">
          <p className="text-xs text-gray-700 mb-1">Date of publication</p>
          <h2 className="text-lg font-semibold">{home.name}</h2>
          <p className="text-lg font-bold text-green-600">{home.price}$</p>
          <FaHeart className="absolute top-3 right-4 text-red-500" />
        </div>




        {/* Description */}
        <div className="bg-gray-200 rounded-xl mt-4 p-4 min-h-[200px]">
          <h3 className="font-medium mb-2">Description</h3>
          <p className="text-sm text-gray-700">
            {home.description}
          </p>
        </div>
      </div>



      {/* Right section */}
      <div className="flex flex-col gap-4 w-full lg:w-1/3">
        {/* User card */}
        <div className="bg-gray-100 rounded-2xl shadow p-6 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-black mb-3"></div>
          <p className="font-medium text-lg mb-2">{home.user}</p>
          <button className="bg-blue-500 text-white rounded-full w-32 py-1 mb-2">
            Message
          </button>
          <button className="bg-green-600 text-white rounded-full w-32 py-1">
            Phone
          </button>
        </div>



        {/* Ads box */}
        <div className="bg-gray-400 rounded-2xl p-6 text-center flex items-center justify-center min-h-[250px]">
          Adds
        </div>
      </div>
   </div>
    )
}


