import {useState,useEffect} from "react";


const useFetch = (url)=>{
const [data,setData] = useState([]);

const [error,setError] = useState(null);



useEffect(()=>{

     const controller = new AbortController();
     const signal = controller.signal;

     const time = setTimeout(()=>{

     fetch(url,{signal}).then((res)=>{
          
          if(!res.ok){

               throw new Error("Could't retrieve the data from server");
          }

         return  res.json();
          
     })
     .then(data=>setData(data))
     .catch((err)=>{
          
          console.log(err)
          setError(err.message)

     });

},2000);


return (()=>{

 console.log("Clean up function called");

 controller.abort();

clearTimeout(time);

})

},[]);

   return [data,error,setData]

};

export default useFetch;