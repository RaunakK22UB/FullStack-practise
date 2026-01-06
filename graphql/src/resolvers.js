const products = require('./data/data');


const Resolver = {
      Query:{
          getProducts: () => products,
          product: (_, { id })=> products.find((item)=> item.id === id)
      },
      Mutation:{
        createProduct:(_,{title , category , price, inStock})=>{
               const newlyCreateProduct ={
                  id: String(products.length+1),
                  title,
                  category,
                  inStock,
                  price
               };


               products.push(newlyCreateProduct);
               return newlyCreateProduct;
        },
         deleteProduct: (_,{id})=>{
            const index = products.findIndex((item)=> item.id == id);

            if(index === -1) return false;

            products.splice(index,1);

            return true;
         },
         updateProduct:(_,{id,...updates})=>{

            const index = products.findIndex((item)=> item.id == id);

            if(index === -1 ) return null;


            const updatedProduct = {
                ...products[index],
                ...updates,
            }

            products[index] = updatedProduct;


            return updatedProduct

         }

      }
}


module.exports = Resolver ;