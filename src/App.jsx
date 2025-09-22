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
  const [toggle, setToggle] = useState(true)


  return (
    <>
      <Navbar />
    
      <div className="flex justify-between w-[1200px] mx-auto my-4">
        <h1 className="text-3xl font-bold m-4">Available Players</h1>
        <div className="flex justify-between gap-5 items-center">
          <button className="btn btn-primary" onClick={()=>{setToggle(true)}}>Available</button>
          <button className="btn btn-primary" onClick={()=>{setToggle(false)}}>Selected</button>
        </div>
      </div>
      {
        toggle===true?  <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <AvailablePlayers playersPromise={playersPromise} />
      </Suspense>: <SelectedPlayers />
      }
  
    </>
  );
}

export default App;
