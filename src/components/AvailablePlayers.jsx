import { use } from 'react';
import AvailableCard from './AvailableCard';

function AvailablePlayers({ playersPromise }) {
  const playersData = use(playersPromise);
  console.log(playersData);

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center w-[1200px] mx-auto my-4'>
      {
        playersData.map(player =><AvailableCard player={player}/> 

        )}
    </div>
  );
}

export default AvailablePlayers;