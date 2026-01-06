const {gql} = require("graphql-tag");


const typedef = gql`


    type Product{
        id: ID!
        title:String!
        category:String!
        price:Float!
        inStock:Boolean!
    }

    type Query{
        getProducts:[Product!]!
        product(id: ID!):Product!
    }

    type Mutation{
          createProduct(
              title: String!
              category:String!
              price: Float!
              inStock: Boolean!
          ):Product

          deleteProduct(id : ID!):Boolean

          updateProduct(
              id:ID!
              title: String
              category: String
              price: Float
              inStock: Boolean
          ): Product
    }
`

module.exports = typedef;