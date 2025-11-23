import { useEffect, useState } from "react";
import Card from "./Card";
import api from "../api";


export default function CardPage() {
  const [data, setdata] = useState([])


  useEffect(() => {
    api.get("home/")
    .then(res =>{
      console.log(res.data)
      setdata(res.data)
    })
    .catch(err => {
      console.log(err.message)
    })

  }, [])

 
  return (
    
    <div className="p-6 mb-30">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((item, index) => (

          <Card key={index} item = {item} />

        ))}
      </div>
    </div>
  );
}