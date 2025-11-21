import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Product from './routes/products.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());



mongoose.connect('mongodb://localhost/products').then(()=>console.log("DB Connected")).catch(err=>console.error(`Error: ${err}`));




app.use(Product);








app.listen(PORT,()=>{

 console.log(`server is runing on port ${PORT}`)

})