const product = require('./models/models')
const Resolver = {
      Query:{
          getProducts:async ()=> await product.find({}),
          product:async (_, { id })=> await product.findById(id)
      },
      Mutation:{
        createProduct:async (_,variable)=>{
             const newProduct = new product(variable);
             return await newProduct.save(); 
        },
         deleteProduct:async  (_,{id})=>{
            const deletedProduct =await  product.findByIdAndDelete(id);

               if(deletedProduct) return true;

               return false;
         },
         updateProduct:async (_,{id,...updates})=>{

            return await product.findByIdAndUpdate(id,updates,{new:true});

         }

      }
}


module.exports = Resolver ;