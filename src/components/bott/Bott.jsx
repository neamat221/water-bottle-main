import React from 'react';
import './Bott.css'


const Bott = ({bottles,handelCard}) => {
    const {img, name, price, stock,quantity,seller,shipping,ratings,category} = bottles
    console.log(bottles)
    return (
        <div className='card bottol'>
            <img src={img} alt="Bottle Photo" />
            <h3> {category}</h3>
            <h3>{name}</h3>
            <h4>Seller:{seller}</h4>
            <h4>Price: {price}</h4>
            <p>Avalivale :{stock}</p>
            <p>Quantity:{quantity}</p>
            <p>Shipping:{shipping}</p>
            <p>ratings:{ratings}</p>
            {/* <button onClick={() => handelCard(bottles)}>By Naw</button>  */}
            <button className='add' onClick={() => handelCard(bottles)}>Add me</button> 
            
        </div> 
    );
};


export default Bott;             