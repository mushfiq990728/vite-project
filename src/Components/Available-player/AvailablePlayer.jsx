import React, { use } from 'react';

import CardPlayer from '../card/cardPlayer';


const AvailablePlayer = ({fetchPromise, setAvailableBalance,availableBalance, purchasedPlayers, setPurchasedPlayers}) => {
    const playerData = use(fetchPromise)
    
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                playerData.map(player =><CardPlayer purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></CardPlayer> )
            }
          
        </div>
    );
};

export default AvailablePlayer;