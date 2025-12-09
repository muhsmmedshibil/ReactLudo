import './RedUser.css'
export function RedUser({
    user,
    diceValue,
    clickCound,
    setClickCound,
    r1, setr1,
    r2, setr2,
    r3, setr3,
    r4, setr4
}) {

    const isSelected = user === 'red' && diceValue === 6;
    return (


        <div className={`row3-col1 red ${isSelected ? 'selected-User' : ''}`}>
            <div className="row3-col1-child white">


                <div className="red1" data-token="r1">
                    {r1 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'red' && diceValue == 6 && clickCound == 0 ? (setr1(0), setClickCound(1)) : setr1(null)

                        }}
                    ></i> : ''}
                </div>


                <div className="red1" data-token="r2">
                    {r2 == null ?
                        <i
                            className='bi bi-geo-alt-fill'

                            onClick={() => {
                                // setCoin2(true), setClickCound(1)
                                user == 'red' && diceValue == 6 && clickCound == 0 ? (setr2(0), setClickCound(1)) : setr2(null)
                            }}
                        ></i> : ''}
                </div>
                <div className="red1" data-token="r3">
                    {r3 == null ? <i
                        className='bi bi-geo-alt-fill'
                        onClick={() => {
                            // setCoin3(true) , setClickCound(1)
                            user == 'red' && diceValue == 6 && clickCound == 0 ? (setr3(0), setClickCound(1)) : setr3(null)
                        }}
                    ></i> : ''}
                </div>
                <div className="red1" data-token="r4">
                    {r4 == null ? <i
                        className='bi bi-geo-alt-fill'

                        onClick={() => {

                            user == 'red' && diceValue == 6 && clickCound == 0 ? (setr4(0), setClickCound(1)) : setr4(null)
                        }}
                    ></i> : ''}
                </div>
            </div>
        </div>
    )
}

















// import './RedUser.css'
// export function RedUser({
//     user, diceValue
// }) {
//     return (

//         <div className={
//             `row3-col1 red ${user === 'red' && diceValue == 6 ? 'selected-User' : ''}`
//         }>
//             <div className="row3-col1-child white">
//                 <div className="red1" data-token="r1">
//                     <i className="bi bi-geo-alt-fill"></i>
//                 </div>
//                 <div className="red1" data-token="r2">
//                     <i className="bi bi-geo-alt-fill"></i>
//                 </div>
//                 <div className="red1" data-token="r3">
//                     <i className="bi bi-geo-alt-fill"></i>
//                 </div>
//                 <div className="red1" data-token="r4">
//                     <i className="bi bi-geo-alt-fill"></i>
//                 </div>
//             </div>
//         </div>
//     )
// }