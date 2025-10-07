import "./App.css"
 import { ToastContainer} from 'react-toastify';
import navImg from './assets/logo.png'
import dollar from './assets/dollar-1.png'
import { Suspense, useState } from "react"
import AvailablePlayer from "./Components/Available-player/AvailablePlayer"
import SelectedPlayer from "./Components/Selected-player/SelectedPlayer"


const fetchPromise  = fetch("player.json").then(res=>res.json())

function App() {
 const [toggle, setToggle] = useState(true)
 const [availableBalance , setAvailableBalance] = useState(600000000)
 const [purchasedPlayers,setPurchasedPlayers] = useState([])

 const removePlayer = (p)=>{
const fileredData = purchasedPlayers.filter(ply => ply.name!==p.name)
setPurchasedPlayers(fileredData)
 setAvailableBalance(availableBalance + p.price)
 }
  return (
    <>
       <div className="navbar bg-base-100 shadow-sm max-w-[1200px] mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl"><img className="w-[60px] h-[60px]" src={navImg} alt="" /></a>
  </div>
  <div className="flex items-center">
    <span className="mr-1.5">{availableBalance}</span>
    <span className="mr-1.5">coin</span>
    <img src= {dollar} alt="" />

  </div>
</div> 
 <div className="border-2 max-w-[1280px] mx-auto flex justify-between items-center">
  <h1 className="font-bold text-2xl">{
    toggle === true? "Available players":`Selected Player(${purchasedPlayers.length}/6)`
}</h1>
  <div className="flex ">
    <button onClick={()=>setToggle(true)} className={`p-3 border-2 border-gray-400 rounded-l-2xl ${toggle === true?"bg-[#E7FE29]":""}`}>Available</button>
    <button onClick={()=>setToggle(false)} className={`p-3 border-2 border-gray-400 rounded-r-2xl ${toggle === false?"bg-[#E7FE29]":""}`}>Selected <span>({purchasedPlayers.length})</span></button>
  </div>

 </div>
 {
  toggle === true?<Suspense fallback = {<p>Player Information is Loading...</p>}>
    <AvailablePlayer purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} fetchPromise= {fetchPromise}></AvailablePlayer>
    
  </Suspense>:<SelectedPlayer removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayer>
 }
  <ToastContainer/>
  
    </>
  )
}

export default App
