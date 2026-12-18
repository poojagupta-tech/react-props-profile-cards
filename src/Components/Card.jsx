import React from "react";

function Card({values,handleClick,index}) {
  const {name, image, profession,friends } = values;
  return (
    <div className=" w-52 bg-white rounded-md overflow-hidden">
      <div className="w-full h-32 bg-sky-200">
        <img className="h-full w-full object-cover" src={image} alt="" />
      </div>
      <div className="w-full p-3">
        <h3 className="text-xl font-semibold">{name}</h3>
        <h5 className="text-xs text-bold">{profession}</h5>
        <button onClick={()=>handleClick(index)}className={`px-3 py-1 ${friends ? "bg-blue-500" : "bg-green-500" } text-xs rounded mt-4 text-white`}>
          {friends === true ? "Friends" : "Add Friend"}
        </button>
      </div>
    </div>
  );
}
export default Card;