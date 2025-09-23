import React from 'react'
import logo from '../assets/logo.png'

function SelectedPlayersCard({player, removePlayer}) {
    const handleRemove = () => {
        removePlayer(player);
    }
  return (
    <div className='flex justify-between w-[1200px] mx-auto border p-4 my-4 items-center'>
     <div className="flex items-center gap-5">
           <div className="img w-[100px] h-[100px] rounded-2xl">
            <img src={player.player_image} alt="Image" className='w-[100px] h-[100px] rounded-full'/>
        </div>
        <div className="felx">
            <h1 className='font-bold text-2xl'>{player.player_name}</h1>
            <p>{player.price} USD</p>
        </div>
     </div>
     <div className="btn">
        <button onClick={handleRemove} >Remove</button>
     </div>
    </div>
  )
}

export default SelectedPlayersCard