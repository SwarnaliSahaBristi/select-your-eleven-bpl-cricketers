import React, { useState } from "react";
import userImg from "../../assets/user-1.png";
import flagImg from "../../assets/report-1.png";
import { toast } from "react-toastify";

const PlayerCard = ({ player,setAvailableBalance, availableBalance, setPurchasedPlayers, purchasedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img
          className="w-full h-[300px] object-cover"
          src={player.Player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-5">
        <div className="flex gap-2">
          <img src={userImg} alt="" />
          <h2 className="card-title">{player.Player_name}</h2>
        </div>
        <div className="flex justify-between mt-4 border-b-1 pb-2 border-gray-300">
          <div className="flex gap-3 items-center">
            <img className="w-[20px] h-[20px]" src={flagImg} alt="" />
            <span>{player.Player_country}</span>
          </div>
          <button className="btn">{player.Playing_role}</button>
        </div>

        <div className="font-bold flex justify-between mt-2">
          <span>Rating</span>
          <span>{player.Rating}</span>
        </div>

        <div className="font-bold flex justify-between mt-2">
          <span>{player.Bating_style}</span>
          <span className="text-gray-400">{player.Bowling_style}</span>
        </div>

        <div className="card-actions flex justify-between mt-4 items-center">
          <p className="font-bold">Price: ${player.Price}</p>
          <button disabled={isSelected} onClick={() => {
            if(availableBalance<player.Price){
                toast("Not Enough Coins!!")
                return
            }
            if(purchasedPlayers.length===6){
                toast("6 Players already selected!")
                return
            }
            setIsSelected(true); 
            setAvailableBalance(availableBalance-player.Price);
            setPurchasedPlayers([...purchasedPlayers, player])
            toast("Player Purchased")
          }} className="btn">
            {isSelected === true ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
