import React, { useState, useRef, useCallback } from 'react';
import './Ludo.css';
import { Container1 } from '../Components/Container1';
import { Container2 } from '../Components/Container2';
import { Container3 } from '../Components/Container3';
import sound from '../../public/dice.mp3'

export function Ludo() {
    const [clickCound, setClickCound] = useState(0)
    const [GclickCound, setGClickCound] = useState(0)
    const audioRef = useRef(null);
    const [diceValue, setDiceValue] = useState(1);
    const [user, setUser] = useState('green')

    // green coins
    const [g1, setg1] = useState(null)
    const [g2, setg2] = useState(null)
    const [g3, setg3] = useState(null)
    const [g4, setg4] = useState(null)

    // yellow coins
    const [y1, sety1] = useState(null)
    const [y2, sety2] = useState(null)
    const [y3, sety3] = useState(null)
    const [y4, sety4] = useState(null)

    // red coins
    const [r1, setr1] = useState(null)
    const [r2, setr2] = useState(null)
    const [r3, setr3] = useState(null)
    const [r4, setr4] = useState(null)

    // blue coins
    const [b1, setb1] = useState(null)
    const [b2, setb2] = useState(null)
    const [b3, setb3] = useState(null)
    const [b4, setb4] = useState(null)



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
            // console.log(g1,'gggggggggggggg11111111111111111111')
            setUser(prevUser => {

                switch (prevUser) {
                    case 'green':

                        return newRoll === 6 || g1 == !null ? 'green' : 'yellow';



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
        <section>
            <div className="setting">
                <div className="players">
                    <div className="player1" data-player="green">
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

                    </div>
                </div>
            </div>

            <div className="container">
                <Container1
                    setUser={setUser}
                    user={user}
                    diceValue={diceValue}
                    clickCound={GclickCound}
                    setClickCound={setGClickCound}


                    g1={g1}
                    setg1={setg1}
                    g2={g2}
                    setg2={setg2}
                    g3={g3}
                    setg3={setg3}
                    g4={g4}
                    setg4={setg4}

                    y1={y1}
                    sety1={sety1}
                    y2={y2}
                    sety2={sety2}
                    y3={y3}
                    sety3={sety3}
                    y4={y4}
                    sety4={sety4}
                />
                <Container2
                    setUser={setUser}
                    user={user}
                    diceValue={diceValue}
                    clickCound={GclickCound}
                    setClickCound={setGClickCound}

                    g1={g1}
                    setg1={setg1}
                    g2={g2}
                    setg2={setg2}
                    g3={g3}
                    setg3={setg3}
                    g4={g4}
                    setg4={setg4}
                />

                <Container3
                    setUser={setUser}
                    user={user}
                    diceValue={diceValue}
                    clickCound={GclickCound}
                    setClickCound={setGClickCound}


                    g1={g1}
                    setg1={setg1}
                    g2={g2}
                    setg2={setg2}
                    g3={g3}
                    setg3={setg3}
                    g4={g4}
                    setg4={setg4}

                    b1={b1}
                    setb1={setb1}
                    b2={b2}
                    setb2={setb2}
                    b3={b3}
                    setb3={setb3}
                    b4={b4}
                    setb4={setb4}

                    r1={r1}
                    setr1={setr1}
                    r2={r2}
                    setr2={setr2}
                    r3={r3}
                    setr3={setr3}
                    r4={r4}
                    setr4={setr4}
                />


            </div>

            <div className="play">
                <div className="players">
                    <div className="player3" data-player="red">

                        <i className="bi bi-person-circle"></i>
                        <div className="dice-area" >
                            {/* <h2>Click to Roll</h2> */}
                            {user === 'red' ? // Using strict equality
                                <div id="player1Dice" className="dice" onClick={clickCound == 0 ? changeUser : ''}>
                                    {/* Dice display logic... */}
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
                    </div>
                    <div className="player4" data-player="blue">
                        <div className="dice-area" >
                            {/* <h2>Click to Roll</h2> */}
                            {user === 'blue' ? // Using strict equality
                                <div id="player1Dice" className="dice" onClick={clickCound == 0 ? changeUser : ''}>
                                    {/* Dice display logic... */}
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
                    </div>
                </div>
            </div>
        </section>
    );
}