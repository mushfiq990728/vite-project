import React from 'react';
import SelectedCard from './SelectedCard';

const SelectedPlayer = ({purchasedPlayers , removePlayer}) => {  // Add curly braces!
    return (
        <div className='max-w-[1200px] mx-auto'>
           {
            purchasedPlayers.map((player, index) => (
                <SelectedCard key={index} removePlayer={removePlayer} player={player}></SelectedCard>
            ))
           }
        </div>
    );
};

export default SelectedPlayer;