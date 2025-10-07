import React from 'react';

const SelectedCard = ({player,removePlayer}) => {  // Add curly braces!
    const handleRemove = ()=>{
        removePlayer(player)
    }
    return (
         <div className='border-2 border-red-500 flex justify-between p-4 mb-3 rounded-lg items-center'>
                <div className='flex items-center'>
                    <img 
                        src={player.image}  // Changed from player.img to player.image
                        className='h-[50px] w-[50px] rounded-2xl object-cover' 
                        alt="" 
                    />
                    <div className='ml-2'>
                        <h1 className='font-bold'>{player.name}</h1>
                        <p className='text-gray-600'>{player.batting}</p>
                    </div>
                </div>
                <div onClick={handleRemove}>
                    <img src="https://i.ibb.co.com/TDj5HbX9/Frame.png" alt="delete" />
                </div>
            </div>
    );
};

export default SelectedCard;