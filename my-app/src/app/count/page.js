'use client';

import {useState, useEffect, useRef} from 'react';

export default function count(){

    const[count,setCount] = useState(0);

    let countRef = useRef(0);

    function countIn(){


        // setCount(count => count +1);
        // setCount(count => count +1);



        // setCount(count +1);

        countRef.current ++;

    }

    useEffect(()=>{

 console.log("Count updated to ",count);

 console.log("CountRef updated to ",countRef.current);

    },[count]);



return(

    <>
     
        <h1 className='m-5'>{countRef.current}</h1>

        <button  className='mx-5' onClick={countIn} >Up</button>

        <button className='btn btn-secondary' onClick={()=>setCount(countRef.current)}>Upload</button>
     
    </>
)


}