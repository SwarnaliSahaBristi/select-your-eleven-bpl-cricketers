import { Suspense, useState } from "react";
import "./App.css";
import { ToastContainer} from 'react-toastify';

import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playersPromise = fetchPlayers();
function App() {
  const [toogle, setToogle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(10000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(
      (ply) => ply.Player_name !== p.Player_name
    );
    console.log(filteredData);
    setPurchasedPlayers(filteredData);
    setAvailableBalance(availableBalance + p.Price);
  };

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>

      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {toogle === true
            ? "Available Players"
            : `Selected Players(${purchasedPlayers.length}/6)`}
        </h1>

        <div className="font-bold">
          <button
            onClick={() => setToogle(true)}
            className={`py-3 px-2 border-1 border-gray-400 rounded-l-2xl border-r-0 ${
              toogle === true ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToogle(false)}
            className={`py-3 px-2 border-1 border-gray-400 rounded-r-2xl border-l-0 ${
              toogle === false ? "bg-[#E7FE29]" : ""
            }`}
          >
            Selected <span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>

      {toogle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            playersPromise={playersPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}
      <ToastContainer/>
    </>
  );
}

export default App;
