import React, { useState } from "react";

function AvailableCard({ player,setAvailableBalance,availableBalance,setPurchasePlayer,purchasePlayer}) {
  const [isSelected, setIssected] = useState(false);

  const handleSelected = (player) => {
    if (availableBalance>=player.price) {
        setIssected(true);
    setAvailableBalance(availableBalance - player.price);
    const newPurchasePlayer = [...purchasePlayer, player];
    setPurchasePlayer(newPurchasePlayer);
    return;
    }else{
        alert("You don't have enough balance");
        return;
    }
  };
  return (
          <div className="gap-4 mx-auto my-4 w-[1200px]">
      <div className="card bg-base-100 w-96 shadow-sm ">
        <figure>
          <img
            src={player.player_image}
            
          />
        </figure>
        <div className="p-4 my-4 mt-3 gap-3">
          <h2 className="card-title">{player.player_name} </h2>
         <div className="flex justify-between">
            <p>{player.player_country} </p>
            <p>{player.playing_role
}</p>
         </div>
         <span>Rating : {player.rating}</span>
          <div className="flex justify-between">
            <p>Right handed</p>
            <p>Left Handed</p>
         </div>
          <div className="flex justify-between">
            <p>{player.price}</p>
            <button className="btn" disabled={isSelected} onClick={()=>{handleSelected(player)}}>{isSelected===true?"Selected":"Choose Player"}</button>
         </div>
        </div>
      </div>
    </div>
  );
}

export default AvailableCard;
