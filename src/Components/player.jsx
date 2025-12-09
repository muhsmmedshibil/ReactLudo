import { useRef, useState } from 'react';
import sound from '../../public/dice.mp3'
import { useCallback } from 'react';
export function Player({ Cname,user ,setDiceValue,diceValue,setGClickCound}) {
    const [clickCound, setClickCound] = useState(0)
    const audioRef = useRef(null);


    const rollDice = () => {
        const newRoll = Math.floor(Math.random() * 6) + 1;
        setDiceValue(newRoll);
        console.log(`Dice rolled: ${newRoll}`);
        return newRoll;
    };

    const changeUser = useCallback(() => {

        const newRoll = rollDice();
        setClickCound(1)
        setGClickCound(0)


        if (audioRef.current) {
            audioRef.current.play()
                .then(() => {
                    console.log("Audio started playing.");
                })
                .catch(error => {
                    console.error("Audio playback failed (possible browser policy):", error);
                });
        }


        setTimeout(() => {
            setUser(prevUser => {

                switch (prevUser) {
                    case 'green':

                        return newRoll === 6 ? 'green' : 'yellow';


                    case 'yellow':

                        return newRoll === 6 ? 'yellow' : 'blue';

                    case 'blue':

                        return newRoll === 6 ? 'blue' : 'red';

                    case 'red':

                        return newRoll === 6 ? 'red' : 'green';

                    default:

                        return 'green';
                }
            });
            console.log(`User change logic executed.`);

            setClickCound(0)
        }, 1000);
    }, []);
    return (
        <div className={Cname} data-player="green">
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
    )
}