import './YellowUser.css'

export function YellowUser({
    user,
    diceValue,
    clickCound,
    setClickCound,
    y1, sety1,
    y2, sety2,
    y3, sety3,
    y4, sety4
}) {

     const isSelected = user === 'yellow' && diceValue === 6;
    return (


        <div className={`row3-col1 yellow ${isSelected ? 'selected-User' : ''}`}>
            <div className="row1-col3-child white">


                <div className="yellow1" data-token="g1">
                    {y1 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'yellow' && diceValue == 6 && clickCound == 0 ? (sety1(0), setClickCound(1)) : sety1(null)

                        }}
                    ></i> : ''}
                </div>


                <div className="yellow1" data-token="g2">
                    {y2 == null ?
                        <i
                            className='bi bi-geo-alt-fill'

                            onClick={() => {
                                // setCoin2(true), setClickCound(1)
                                user == 'yellow' && diceValue == 6 && clickCound == 0 ? (sety2(0), setClickCound(1)) : sety2(null)
                            }}
                        ></i> : ''}
                </div>
                <div className="yellow1" data-token="g3">
                    {y3 == null ? <i
                        className='bi bi-geo-alt-fill'
                        onClick={() => {
                            // setCoin3(true) , setClickCound(1)
                            user == 'yellow' && diceValue == 6 && clickCound == 0 ? (sety3(0), setClickCound(1)) : sety3(null)
                        }}
                    ></i> : ''}
                </div>
                <div className="yellow1" data-token="g4">
                    {y4 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'yellow' && diceValue == 6 && clickCound == 0 ? (sety4(0), setClickCound(1)) : sety4(null)
                        }}
                    ></i> : ''}
                </div>
            </div>
        </div>
       
    )
}