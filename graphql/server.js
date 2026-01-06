const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const  Resolver  = require("./src/resolvers")
const  typedef  = require("./src/schema")


async function  StartServer (){
       const server = new  ApolloServer({
              resolvers:Resolver,
              typeDefs : typedef
       })
        
       const { url } = await startStandaloneServer(server,{
            listen : {port : 4000}
       })

       console.log(`server is running on ${url}`)
}

StartServer();