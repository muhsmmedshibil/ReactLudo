import { Cols } from './Clos'
import './Container1.css'
import { GreenUser } from './GreenUser'
import { YellowUser } from './YellowUser'

export function Container1({
    user,
    setUser,
    diceValue,
    clickCound,
    setClickCound,

    g1, setg1,
    g2, setg2,
    g3, setg3,
    g4, setg4,

    y1, sety1,
    y2, sety2,
    y3, sety3,
    y4, sety4
}) {

    const greenUser = {
        Top1: [10, 11, 12],
        Top2: [9, 'y51', 13],
        Top3: [8, 'y52', 14],
        Top4: [7, 'y53', 15],
        Top5: [6, 'y54', 16],
        Top6: [5, 'y55', 17],
        yellowBall: [13]
    }

    const yellowUser = {
        Top1: [49, 50, 12],
        Top2: [48, 'y51', 0],
        Top3: [47, 'y52', 1],
        Top4: [46, 'y53', 2],
        Top5: [45, 'y54', 3],
        Top6: [44, 'y55', 4],
    }
    return (
        <div className="container1">
            <GreenUser

                user={user}
                diceValue={diceValue}
                clickCound={clickCound}
                setClickCound={setClickCound}
                g1={g1}
                setg1={setg1}
                g2={g2}
                setg2={setg2}
                g3={g3}
                setg3={setg3}
                g4={g4}
                setg4={setg4}
            />
            <div className="row1-col2">
                {greenUser.Top1.map((value, index) =>
                    <Cols
                        setUser={setUser}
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

                {greenUser.Top2.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 9 ? 'cols' : value == 13 ? 'cols cols-yellow' : ''}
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


                <div className="cols cols-yellow">

                    {greenUser.yellowBall.map((value, index) =>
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

                {greenUser.Top3.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 8 ? 'cols' : value == 'y52' ? 'cols cols-yellow' : value == 14 ? 'cols' : ''}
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

                {greenUser.Top4.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 7 ? 'cols' : value == 'y53' ? 'cols cols-yellow' : value == 15 ? 'cols' : ''}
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

                {greenUser.Top5.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 6 ? 'cols' : value == 'y54' ? 'cols cols-yellow' : value == 16 ? 'cols' : ''}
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



                {greenUser.Top6.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 5 ? 'cols' : value == 'y55' ? 'cols cols-yellow' : value == 17 ? 'cols' : ''}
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
            <YellowUser
                user={user}
                diceValue={diceValue}
                clickCound={clickCound}
                setClickCound={setClickCound}
                y1={y1}
                sety1={sety1}
                y2={y2}
                sety2={sety2}
                y3={y3}
                sety3={sety3}
                y4={y4}
                sety4={sety4} />
        </div>
    )
}