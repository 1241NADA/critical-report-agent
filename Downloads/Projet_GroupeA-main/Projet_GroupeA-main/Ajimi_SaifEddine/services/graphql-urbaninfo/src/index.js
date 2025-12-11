const { ApolloServer, gql } = require('apollo-server');
const fs = require('fs');
const path = require('path');

const typeDefs = gql(fs.readFileSync(path.join(__dirname, 'schema.graphql'), 'utf8'));

// Résolveurs simples en mémoire pour la démo
const resolvers = {
  Query: {
    zoneInfo: async (_, { zone }) => {
      // Simuler récupération de la pollution (peut venir d'une DB ou d'un service SOAP)
      const pollution = zone === 'CentreVille'
        ? { aqi: 120, pm25: 35.5, pm10: 60.2 }
        : { aqi: 45, pm25: 10.1, pm10: 20.3 };

      // Simuler transports (en vrai on peut appeler le REST transport)
      const transports = [
        { line: 'Ligne 1', nextDepartures: ['12:30','12:50'], status: 'ok' },
        { line: 'Ligne 2', nextDepartures: ['12:40','13:00'], status: 'retard' }
      ];

      return { zone, pollution, transports };
    }
  }
};

const server = new ApolloServer({ typeDefs, resolvers });

const PORT = process.env.PORT || 4000;
server.listen({ port: PORT }).then(({ url }) => {
  console.log(`GraphQL UrbanInfo running at ${url}`);
});
