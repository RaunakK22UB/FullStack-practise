const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const  Resolver  = require("./src/resolver")
const  typedef  = require("./src/sechema")
const mongooseServer = require('./src/db/db')


async function  StartServer (){
       await mongooseServer();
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