import { Cols } from './Clos'
import './Container2.css'

export function Container2({
    user,
    setUser,
    diceValue,
    clickCound,
    setClickCound,

    g1, setg1,
    g2, setg2,
    g3, setg3,
    g4, setg4
}) {

    const greenUser = {
        Greenball:[0],
        LeftTop: [1, 2, 3, 4, 50],
        LeftMiddle: ['g51', 'g52', 'g53', 'g54', 'g55'],
        LeftBottum: [49, 48, 47, 46, 45, 44],
        BlueBall:[26],
        RightTop: [18, 19, 20, 21, 22, 23],
        RightMiddle: ['b51', 'b52', 'b53', 'b54', 'b55'],
        RightBottum: [24, 30, 29, 28, 27],
        LastOne:[25]
    }
    return (
        <div className="container2">
            <div className="row2-col1">
                <div className="cols"></div>
                <div className="cols cols-green">
                    {greenUser.Greenball.map((value, index) =>
                        <Cols
                        user={user}
                            key={value}
                            CName={'ball'}
                            ColNo={value}
                            diceValue={diceValue}
                            g1={g1}
                            setg1={setg1}
                            g2={g2}
                            setg2={setg2}
                            g3={g3}
                            setg3={setg3}
                            g4={g4}
                            setg4={setg4} />
                    )}
                </div>

                {greenUser.LeftTop.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}




                {greenUser.LeftMiddle.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols cols-green'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}

                




                {greenUser.LeftBottum.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}




            </div>
            <div className="row2-col2">
                <div className="cuntainer-triangle">
                    <div className="Triangle-right"></div>
                    <div className="Triangle-up"></div>
                    <div className="Triangle-left"></div>
                    <div className="Triangle-down"></div>
                </div>
            </div>


            <div className="row2-col3">

                {greenUser.RightTop.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}

               
                {greenUser.RightMiddle.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols cols-blue'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}
                
                    




                {greenUser.RightBottum.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}
                <div className="cols cols-blue">
                    {greenUser.BlueBall.map((value, index) =>
                        <Cols
                        user={user}
                            key={value}
                            CName={'ball'}
                            ColNo={value}
                            diceValue={diceValue}
                            g1={g1}
                            setg1={setg1}
                            g2={g2}
                            setg2={setg2}
                            g3={g3}
                            setg3={setg3}
                            g4={g4}
                            setg4={setg4} />
                    )}
                </div>
                {greenUser.LastOne.map((value, index) =>
                    <Cols
                    user={user}
                        key={value}
                        CName='cols'
                        ColNo={value}
                        diceValue={diceValue}
                        g1={g1}
                        setg1={setg1}
                        g2={g2}
                        setg2={setg2}
                        g3={g3}
                        setg3={setg3}
                        g4={g4}
                        setg4={setg4} />
                )}
            </div>
        </div>
    )
}