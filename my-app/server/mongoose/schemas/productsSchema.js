import mongoose from 'mongoose';


const productsSchemaDb = new mongoose.Schema({

   title: {

          type: mongoose.Schema.Types.String,
          required: true

   },

   description: {
       
          type: mongoose.Schema.Types.String,
          required: true
   },
  
   price:{
        
     type: mongoose.Schema.Types.Number,
     required: true


   },

   rating:{

          type: mongoose.Schema.Types.Number,
          required: true
   },

   about:{
         type: mongoose.Schema.Types.String,
         default: "This is a great product"
               
   },
  
   image: {

            data: mongoose.Schema.Types.Buffer,
            contentType: String

   }










},{timestamps: true})

export const Pro = mongoose.model('Pro',productsSchemaDb)