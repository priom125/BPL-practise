import React from 'react'
import SelectedPlayersCard from './SelectedPlayersCard'

function SelectedPlayers({purchasePlayer,removePlayer}) {
  return (
    <div className='w-[1200px] mx-auto'>
     {
      purchasePlayer.map(player=><SelectedPlayersCard player={player} removePlayer={removePlayer} />)
     }
    </div>
  )
}

export default SelectedPlayers