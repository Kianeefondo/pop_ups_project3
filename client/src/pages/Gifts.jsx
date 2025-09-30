import React, { useState, useEffect } from 'react'
import './Gifts.css'
import Card from '../components/Card'

const Gifts = (props) => {

    const [popups, setPopups] = useState([])

    useEffect(() => {
        setPopups(props.data)
    }, [props])
    
    return (
        <div className="Gifts">
            <main>
            {
                popups && popups.length > 0 ?
                popups.map((popup,index) => 
                    
                   <Card id={popup.id} 
                         image={popup.image} 
                         name={popup.name} 
                         pricepoint={popup.pricePoint} 
                         audience={popup.audience} />

                ) : <h3 className="noResults">{'No Pop ups Yet 😞'}</h3>
            }
            </main>
        </div>  
    )
}

/*** 
const Gifts = (props) => {

    const [gifts, setGifts] = useState([])

    useEffect(() => {
        setGifts(props.data)
    }, [props])
    
    return (
        <div className="Gifts">
            <main>
            {
                gifts && gifts.length > 0 ?
                gifts.map((gift,index) => 
                    
                   <Card id={gift.id} 
                         image={gift.image} 
                         name={gift.name} 
                         pricepoint={gift.pricePoint} 
                         audience={gift.audience} />

                ) : <h3 className="noResults">{'No Gifts Yet 😞'}</h3>
            }
            </main>
        </div>  
    )
}
*/
export default Gifts