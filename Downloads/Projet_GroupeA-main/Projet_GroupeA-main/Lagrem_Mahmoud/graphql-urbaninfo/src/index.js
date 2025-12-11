const express = require("express");
const cors = require("cors");
const { graphqlHTTP } = require("express-graphql");
const schema = require("./schema");
const resolvers = require("./resolvers");

const app = express();
app.use(cors());

app.use("/graphql", graphqlHTTP({
  schema: schema,
  rootValue: resolvers,
  graphiql: true,
}));

const PORT = 4000;

app.listen(PORT, () =>
  console.log(`GraphQL Smart City running at http://localhost:${PORT}/graphql`)
);
