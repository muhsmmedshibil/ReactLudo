import { useState } from 'react';
import './GreenUser.css';

export function GreenUser({
    user,
    diceValue,
    clickCound,
    setClickCound,
    g1, setg1,
    g2, setg2,
    g3, setg3,
    g4, setg4
}) {




    const isSelected = user === 'green' && diceValue === 6;

    return (
        <div className={`row3-col1 green ${isSelected ? 'selected-User' : ''}`}>
            <div className="row1-col1-child white">


                <div className="green1" data-token="g1">
                    {g1 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'green' && diceValue == 6 && clickCound == 0 ? (setg1(0), setClickCound(1)) : setg1(null)

                        }}
                    ></i> : ''}
                </div>


                <div className="green1" data-token="g2">
                    {g2 == null ?
                        <i
                            className='bi bi-geo-alt-fill'

                            onClick={() => {
                                // setCoin2(true), setClickCound(1)
                                user == 'green' && diceValue == 6 && clickCound == 0 ? (setg2(0), setClickCound(1)) : setg2(null)
                            }}
                        ></i> : ''}
                </div>
                <div className="green1" data-token="g3">
                    {g3 == null ? <i
                        className='bi bi-geo-alt-fill'
                        onClick={() => {
                            // setCoin3(true) , setClickCound(1)
                            user == 'green' && diceValue == 6 && clickCound == 0 ? (setg3(0), setClickCound(1)) : setg3(null)
                        }}
                    ></i> : ''}
                </div>
                <div className="green1" data-token="g4">
                    {g4 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'green' && diceValue == 6 && clickCound == 0 ? (setg4(0), setClickCound(1)) : setg4(null)
                        }}
                    ></i> : ''}
                </div>
            </div>
        </div>
    );
}