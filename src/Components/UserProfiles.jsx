import { useRef, useState } from 'react';
import sound from '../../public/dice.mp3'
import {useCallback } from 'react';
import { Player } from './player';

export function UserProfils({ user, diceValue, setGClickCound , setDiceValue ,setUser ,Cname }) {
    

   


    

    return (
        <div className={Cname}>
            <div className="players">
                <Player Cname = 'player1' user={user} diceValue={diceValue} setDiceValue={setDiceValue} setUser={setUser} setGClickCound={setGClickCound}/>
                <Player Cname = 'player2'user={user} diceValue={diceValue} setDiceValue={setDiceValue} setUser={setUser} setGClickCound={setGClickCound}/>
                {/* <div className="player1" data-player="green">
                    <i className="bi bi-person-circle"></i>
                    <div className="dice-area" >

                        {user === 'green' ?
                            <div id="player1Dice" className="dice"
                                onClick={clickCound == 0 ? changeUser : ''}>
                                {
                                    diceValue === 1 ? <i className="bi bi-dice-1-fill rotate-360"></i> :
                                        diceValue === 2 ? <i className="bi bi-dice-2-fill rotate-360" ></i> :
                                            diceValue === 3 ? <i className="bi bi-dice-3-fill rotate-360"></i> :
                                                diceValue === 4 ? <i className="bi bi-dice-4-fill rotate-360"></i> :
                                                    diceValue === 5 ? <i className="bi bi-dice-5-fill rotate-360"></i> :
                                                        <i className="bi bi-dice-6-fill rotate-360"></i>
                                }
                            </div>
                            : ''}
                    </div>
                    <audio ref={audioRef} src={sound} preload="auto" />
                </div>
                <div className="player2" data-player="yellow">
                    <div className="dice-area">

                        {user === 'yellow' ?
                            <div id="player1Dice" className="dice"
                                onClick={clickCound == 0 ? changeUser : ''}>

                                {
                                    diceValue === 1 ? <i className="bi bi-dice-1-fill"></i> :
                                        diceValue === 2 ? <i className="bi bi-dice-2-fill"></i> :
                                            diceValue === 3 ? <i className="bi bi-dice-3-fill"></i> :
                                                diceValue === 4 ? <i className="bi bi-dice-4-fill"></i> :
                                                    diceValue === 5 ? <i className="bi bi-dice-5-fill"></i> :
                                                        <i className="bi bi-dice-6-fill"></i>
                                }
                            </div>
                            : ''}
                    </div>
                    <i className="bi bi-person-circle"></i>

                </div> */}
            </div>
        </div>
    )
}