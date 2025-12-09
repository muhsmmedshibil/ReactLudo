export function Cols({
    user,
    setUser,
    CName,
    ColNo,
    diceValue,
    g1, setg1,
    g2, setg2,
    g3, setg3,
    g4, setg4
}) {


    // function changeUser (){
    //     setTimeout(() => {
    //         setUser(prevUser => {

    //             switch (prevUser) {
    //                 case 'green':

    //                     return diceValue === 6  ? 'green' : 'yellow';


    //                 case 'yellow':

    //                     return diceValue === 6 ? 'yellow' : 'blue';

    //                 case 'blue':

    //                     return diceValue === 6 ? 'blue' : 'red';

    //                 case 'red':

    //                     return diceValue === 6 ? 'red' : 'green';

    //                 default:

    //                     return 'green';
    //             }
    //         });
    //         console.log(`User change logic executed.`);

    //         // setClickCound(0)
    //     }, 1000);
    // }

    return (
        <div className={CName}>
            {g1 == ColNo ? <i className="bi bi-geo-alt-fill" id='green'
                onClick={() => {
                    user=='green'?(setg1(g1 + diceValue),
                changeUser()):''
                }}></i> : ''}
            {g2 == ColNo ? <i className="bi bi-geo-alt-fill" id='green'
                onClick={() => {
                    setg2(g2 + diceValue)
                }}></i> : ''}
            {g3 == ColNo ? <i className="bi bi-geo-alt-fill" id='green'
                onClick={() => {
                    setg3(g3 + diceValue)
                }}></i> : ''}
            {g4 == ColNo ? <i className="bi bi-geo-alt-fill" id='green'
                onClick={() => {
                    setg4(g4 + diceValue)
                }}></i> : ''}
        </div>
    )

}