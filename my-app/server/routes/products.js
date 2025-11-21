import {Router} from 'express';
import multer from 'multer';
import{Pro} from '../mongoose/schemas/productsSchema.js';

import mongoose from 'mongoose';

const router = Router();

const storage =multer.memoryStorage();

const upload = multer({storage});



router.post('/api/products', upload.single('image'), async (req,res)=>{
 
    try{
    const {title, description, price,rating} = req.body;
  
    if(!title || !description || !price || !rating){

       return res.status(400).send({msg: "Plesae enter all fields"});

    }

    const newProduct = new Pro({

          title,
          description,
          price,
          rating,
          image: {
               
            data: req.file.buffer,
            contentType: req.file.mimetype


          }
 


    });

    const savedProduct = await newProduct.save();

    return res.status(201).json({msg: "Product created successfully",product:{

            _id: savedProduct._id,
            title: savedProduct.title,
            description: savedProduct.description,
            price: savedProduct.price,
            rating: savedProduct.rating,
            image: savedProduct.image? `data:${savedProduct.image.contentType};base64,${savedProduct.image.data.toString('base64')}` : null



    }});





    } catch(err){

             console.error(err.message);

             return res.status(500).send({msg: "Server Error'"});



    }


} )


router.get('/api/products', async (req,res)=>{


  try{

   const products = await Pro.find();

   const fmp = products.map((p)=>({

     _id: p._id,
     title: p.title,
     description: p.description,
     price:p.price,
     rating:p.rating,
     image: p.image ? `data:${p.image.contentType};base64,${p.image.data.toString('base64')}`: null


   }));

    return res.json(fmp);


  }catch(err){

     console.error(err.message);

     return res.status(500).send({msg: "Server Error"});

  }




})


router.get('/api/products/:id', async (req,res)=>{

const {id} = req.params;

console.log("Received ID:", id);


if(!mongoose.Types.ObjectId.isValid(id)){

      return res.status(400).send({msg: "Invalid product Id"});


}

try{

    const product = await Pro.findById(id);

    if(!product){

       return res.status(404).send({msg: "Product not found"});
    }

    return res.json(product);


}catch(err){


 console.error(err.message);
 return res.status(500).send({msg: "Server Error"});
}







})




export default router;