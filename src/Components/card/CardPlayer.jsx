import React, { useState } from 'react';
import userImg from '../../assets/user-1.png'
import flagImg from '../../assets/report-1.png'
import { toast } from 'react-toastify';

const CardPlayer = ({player,setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers}) => {
    const [isSelected, setIsSelected] = useState(false)
    
    return (
        <div className="card bg-base-100 shadow-sm p-4">
  <figure>
    <img className='w-full h-[550px] object-contain'
      src={player.image}
      alt="Shoes"/>
  </figure>
  <div className="mt-4">
    <div className='flex'>
        <img src={userImg} alt="" />
    <h2 className="card-title ml-2">{player.name}</h2>
    </div>
    <div className='flex justify-between mt-4 border-b-1 pb-2.5 border-gray-400'>
        <div className='flex items-center'>
            <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
            <span className='ml-2'>{player.country}</span>
        </div>
        <button className='btn'>{player.role}</button>
    </div>

    <div className='flex justify-between font-bold'>
        <span>Rating</span>
        <span>5</span>

    </div>
    <div className='flex justify-between'>
        <span className='font-bold'>{player.batting}</span>
        <span>{player.bowling}</span>
    </div>
    <div className="card-action mt-4 flex justify-between items-center">
        <p className='font-bold'>Price: {player.price}</p>
      <button disabled={isSelected} onClick={()=>{
        if(availableBalance<player.price){
            toast('Not enough money')
            return
        }
        if(purchasedPlayers.length === 6){
          toast("6 player already selected")
          return
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance-player.price ) 
        setPurchasedPlayers([...purchasedPlayers,player])
      }}  className="btn">{isSelected=== true?'selected':'Choose Player'}</button>
    </div>
  </div>
</div>
    );
};

export default CardPlayer;