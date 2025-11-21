'use client';

import Products from "./products/products";
import useFetch from "../components/useFetch";




export default function Product(){



const [products,error,setproducts] = useFetch('http://localhost:5000/api/products');


function rmItem(_id){

const delProducts = products.filter((product)=> product._id != _id);

setproducts(delProducts);

}

async function handleSubmit(e){

const formData = new FormData(e.target);

e.preventDefault();

try{

const res =  await fetch('http://localhost:5000/api/products',{
     
     method: 'POST',
     body: formData


});


const data = await res.json();

if(res.ok){

     setproducts(prev=>[...prev,data.product]);
     e.target.reset();
}else{

     console.log(data.msg);
}

}catch(err){

 console.log(err.msg);
}

}







if(!products || products.length === 0){
 return (
 
 <> 
 
 {!error && <img src='/images/Loading.webp' alt='image not found'></img> }
 {error && <p>{error}</p>}
</>
 )
}

// products.sort((x,y)=>y.rating - x.rating);

// const productsFiltered = products.filter((product)=> product.price<3700)

const ProductsList = products.map((product)=><Products key={product._id} _id={product._id} img={product.image || 'my-app\public\images\notFound.avif'} title={product.title} description={product.description} price={product.price} rating={product.rating}  rmitem={rmItem} />)


return(

<>



  
 
 {ProductsList}

   <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" required />
        <input type="text" name="description" placeholder="Description" required />
        <input type="number" name="price" placeholder="Price" required />
        <input type="number" name="rating" placeholder="Rating" step="0.1" required />
        <input type="file" name="image" accept="image/*" required />
        <button type="submit">Add Product</button>
      </form>

</>

)



}