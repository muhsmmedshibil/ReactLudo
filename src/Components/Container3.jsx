import { BlueUser } from './BlueUser'
import { Cols } from './Clos'
import './container3.css'
import { RedUser } from './RedUser'

export function Container3({
    user,
    setUser,
    diceValue,
    clickCound,
    setClickCound,


    g1, setg1,
    g2, setg2,
    g3, setg3,
    g4, setg4,

    b1, setb1,
    b2, setb2,
    b3, setb3,
    b4, setb4,

    r1, setr1,
    r2, setr2,
    r3, setr3,
    r4, setr4

}) {

    const greenUser = {
        Bottum1: [38, 37, 36],
        Bottum2: ['r51', 35],
        Bottum3: [40, 'r52', 34],
        Bottum4: [41, 'r53', 33],
        Bottum5: [42, 'r54', 32],
        Bottum6: [43, 'r55', 31],
        RedBall: [39]
    }

    return (
        <div className="container3">
            <RedUser
                setUser={setUser}
                user={user}
                diceValue={diceValue}
                clickCound={clickCound}
                setClickCound={setClickCound}

                r1={r1}
                setr1={setr1}
                r2={r2}
                setr2={setr2}
                r3={r3}
                setr3={setr3}
                r4={r4}
                setr4={setr4}
            />
            <div className="row3-col2">

                {greenUser.Bottum6.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 43 ? 'cols' : value == 'r55' ? 'cols cols-red' : value == 31 ? 'cols' : ''}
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

                {greenUser.Bottum5.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 42 ? 'cols' : value == 'r54' ? 'cols cols-red' : value == 32 ? 'cols' : ''}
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

                {greenUser.Bottum4.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 41 ? 'cols' : value == 'r53' ? 'cols cols-red' : value == 33 ? 'cols' : ''}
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

                {greenUser.Bottum3.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 40 ? 'cols' : value == 'r52' ? 'cols cols-red' : value == 34 ? 'cols' : ''}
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

                <div className="cols cols-red">
                    {greenUser.RedBall.map((value, index) =>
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

                {greenUser.Bottum2.map((value, index) =>
                    <Cols
                        user={user}
                        key={value}
                        CName={value == 'r51' ? 'cols cols-red' : value == 35 ? 'cols' : ''}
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

                {greenUser.Bottum1.map((value, index) =>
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
            <BlueUser
                setUser={setUser}
                user={user}
                diceValue={diceValue}
                clickCound={clickCound}
                setClickCound={setClickCound}

                b1={b1}
                setb1={setb1}
                b2={b2}
                setb2={setb2}
                b3={b3}
                setb3={setb3}
                b4={b4}
                setb4={setb4}

            />
        </div>
    )
}