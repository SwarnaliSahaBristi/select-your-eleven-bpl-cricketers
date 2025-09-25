import React from 'react';
import deleteImg from "../../assets/Frame.png";

const SelectedCard = ({player, removePlayer}) => {
    const handleRemove = () =>{
        removePlayer(player)
    }
    return (
        <div className="border-2 border-gray-300 p-3 flex justify-between items-center rounded-xl my-3">
        <div className="flex gap-3">
            <img src={player.Player_image} className="w-[50px] h-[50px] rounded-xl" alt="" />
            <div>
                <h2 className="font-bold">{player.Player_name}</h2>
                <p className="text-xs">{player.Playing_role}</p>
            </div>
        </div>
        <div onClick={handleRemove}>
          <img src={deleteImg} alt="" />
        </div>
      </div>
    );
};

export default SelectedCard;