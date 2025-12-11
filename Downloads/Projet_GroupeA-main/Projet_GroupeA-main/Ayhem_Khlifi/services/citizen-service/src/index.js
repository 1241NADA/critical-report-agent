const express = require("express")
const { ApolloServer } = require("@apollo/server")
const { expressMiddleware } = require("@apollo/server/express4")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const typeDefs = require("./schema")
const resolvers = require("./resolvers")

const app = express()

// MongoDB Connection
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/citizen_db"
mongoose
  .connect(mongoUri)
  .then(() => console.log("MongoDB connected for Citizen Service"))
  .catch((err) => console.log("MongoDB connection error:", err))

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Citizen Services GraphQL",
    timestamp: new Date().toISOString(),
  })
})

// Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
})

async function startServer() {
  await server.start()
  
  app.use(cors())
  app.use(express.json())
  app.use('/graphql', expressMiddleware(server))

  const PORT = process.env.PORT || 3005
  app.listen(PORT, () => {
    console.log(`Citizen Service GraphQL running on http://localhost:${PORT}/graphql`)
  })
}

startServer().catch((err) => {
  console.error("Failed to start GraphQL server:", err)
  process.exit(1)
})
