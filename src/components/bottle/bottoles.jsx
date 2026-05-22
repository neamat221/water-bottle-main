import React, { use, useState } from 'react';
import Bott from '../bott/Bott';
import './bottles.css'


const Bottoles = ({bottlesPromis}) => {

    const [cart,setCart] = useState([])

    const handelCard = (bottle,bottles) =>{
        console.log("add")  
    }


    const bottles = use(bottlesPromis)
    // console.log(bottles)
    return (
        <div>
            <h3>Bottles:{bottles.length}</h3>
           <div className='bottle-container'> 
             {
                bottles.map(bottles => <Bott
                     key={bottles.id} 
                     handelCard={handelCard}
                     bottles={bottles}></Bott>)
            }
           </div>
            
        </div>
    );
};


export default Bottoles; 