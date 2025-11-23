import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useEffect, useState } from "react";
import { MAIN_URL } from "../api";
import { Link } from "react-router-dom";
import api from "../api";


export default function Card({item}) {
  const fav_code = localStorage.getItem("fav_code")
  const [fav, setFav] = useState(false);

    const new_item = {fav_code: fav_code, home_id: item.id}


      function add_Item(){
        api.post("add_items/", new_item)
        .then(res => {
            console.log(res.data)
            setFav(true)
            
        })
        .catch(err => {
            console.log(err.message)
        })
    }

    useEffect(()=>{
      if(item.id){
        api.get(`product_in_cart?fav_code=${fav_code}&home_id=${item.id}`)
        .then(res => {
          setFav(res.data.product_in_cart)
        })
        .catch(err => {
          console.log(err.message)
        })
      }

    }, [fav_code, item.id])
  

  return (
    <div
      // onClick={() => navigate(`/homedetail`)}
      className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
    >
      <button
        onClick={add_Item}
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
        disabled = {fav}
      >
        {fav ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-600" />}
      </button>
      <Link to={`/homedetail/${item.id}`}>
      <img
        src={`${MAIN_URL}${item.images[0].image}`}
        alt={name}
        className="w-full h-48 object-cover"
      />


      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{item.name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
        <span className="text-lg font-bold text-green-600">{item.price}$</span>
      </div>
      </Link>
    </div>
  );
}