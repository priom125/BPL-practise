import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers";
import Navbar from "./components/Navbar";
import SelectedPlayers from "./components/SelectedPlayers";

const fetchPlayer = async () => {
  const response = await fetch("/player.json");
  const data = await response.json();
  return data;

};
  const playersPromise = fetchPlayer();


function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000);
  const [purchasePlayer, setPurchasePlayer] = useState([]);

  const removePlayer = (p) => {
    const remainingPlayer = purchasePlayer.filter(player => player.id !== p.id);
    setPurchasePlayer(remainingPlayer);
    setAvailableBalance(availableBalance + p.price);
  }
  return (
    <>
      <Navbar availableBalance={availableBalance} />
    
      <div className="flex justify-between w-[1200px] mx-auto my-4">
        <h1 className="text-3xl font-bold m-4">{toggle===true?"Available Players":`Selected Players(${purchasePlayer.length}/6)`}</h1>
        <div className="flex justify-between gap-5 items-center">
          <button className="btn btn-primary" onClick={()=>{setToggle(true)}}>Available</button>
          <button className="btn btn-primary" onClick={()=>{setToggle(false)}}>Selected</button>
        </div>
      </div>
      {
        toggle===true?  <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <AvailablePlayers playersPromise={playersPromise} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} purchasePlayer={purchasePlayer} setPurchasePlayer={setPurchasePlayer} />
      </Suspense>: <SelectedPlayers purchasePlayer={purchasePlayer} setPurchasePlayer={setPurchasePlayer} removePlayer={removePlayer}/>
      }
  
    </>
  );
}

export default App;
