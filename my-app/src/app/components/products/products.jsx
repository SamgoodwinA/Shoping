"use client";
import Style from './product.module.css'
import PropTypes from 'prop-types';
import {useState,useContext} from 'react';
import {dataContext} from '../../page'
import {useRouter} from 'next/navigation';







export default function Products({

img = "/images/notFound.avif",
title = "Product Title",
description = "Product Description",
price ,
rating ,
show = true,
rmitem ,
_id,

}){

   const data = useContext(dataContext);

   const router = useRouter()
 
   const[Byes,getByes] = useState(false);
   const[addDiscount,setaddDiscount] = useState(price);

   function Purchase(discount,e){

           console.log(`Your have purchased ${title} for ${price} with discount of ${discount}%`);
           console.log(e);
           getByes(true);
           setaddDiscount(price - (price*discount/100));
   }


   if(show) {
    // const Iname = "BIBA";
return(

   _id && <div className={Style.card } >

        <img src={img} alt='Img not found!' onClick={()=>router.push(`/products/${_id}`)}/>
        <h3 style={{color: "brown",textAlign: "center"}}>{title}</h3>
        <p>{description}</p>
        <h5>${addDiscount}</h5>
        <h6>Rating:{rating}</h6>
        <button onClick={(event)=>{Purchase(20),console.log(event)}}>Buy now to get 20% off</button>
        <button onClick={()=>{rmitem(_id)}}>Delete</button>
        <p>{Byes? 'Purchased' : 'Purchase'}</p>
        <h6>{data}</h6>
    </div>
  
);

   }
   
   else{

    return(


 <div className="card">Product not available</div>

    )


   }
}

