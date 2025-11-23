import CardPage from "../Card/CardPage";
import Header from "./Header";
import { randomValue } from "../RandomCartCode";
import { useEffect } from "react";

export default function Home() {

  useEffect(()=>{
    if(localStorage.getItem("fav_code") === null){
      localStorage.setItem("fav_code", randomValue)
    }
  }, [])


  return (
    <div className="flex flex-col mt-20 p-6 gap-6">
      {/* Search bar */}
      <div className="flex justify-center">
        <Header />
      </div>

      {/* Cards grid */}
      <CardPage />
    </div>
  )}