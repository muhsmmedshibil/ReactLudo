import './BlueUser.css'

export function BlueUser({
    user,
    diceValue,
    clickCound,
    setClickCound,
    b1, setb1,
    b2, setb2,
    b3, setb3,
    b4, setb4
}) {

    const isSelected = user === 'blue' && diceValue === 6;
    return (


        <div className={`row3-col1 blue ${isSelected ? 'selected-User' : ''}`}>
            <div className="row3-col3-child white">


                <div className="blue1" data-token="g1">
                    {b1 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'blue' && diceValue == 6 && clickCound == 0 ? (setb1(0), setClickCound(1)) : setb1(null)

                        }}
                    ></i> : ''}
                </div>


                <div className="blue1" data-token="g2">
                    {b2 == null ?
                        <i
                            className='bi bi-geo-alt-fill'

                            onClick={() => {
                                // setCoin2(true), setClickCound(1)
                                user == 'blue' && diceValue == 6 && clickCound == 0 ? (setb2(0), setClickCound(1)) : setb2(null)
                            }}
                        ></i> : ''}
                </div>
                <div className="blue1" data-token="g3">
                    {b3 == null ? <i
                        className='bi bi-geo-alt-fill'
                        onClick={() => {
                            // setCoin3(true) , setClickCound(1)
                            user == 'blue' && diceValue == 6 && clickCound == 0 ? (setb3(0), setClickCound(1)) : setb3(null)
                        }}
                    ></i> : ''}
                </div>
                <div className="blue1" data-token="g4">
                    {b4 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'blue' && diceValue == 6 && clickCound == 0 ? (setb4(0), setClickCound(1)) : setb4(null)
                        }}
                    ></i> : ''}
                </div>
            </div>
        </div>

    )
}
