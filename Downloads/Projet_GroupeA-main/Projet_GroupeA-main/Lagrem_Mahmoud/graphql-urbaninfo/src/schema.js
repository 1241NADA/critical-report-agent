const { buildSchema } = require("graphql");

module.exports = buildSchema(`

  type Traffic {
    level: String
    message: String
  }

  type Line {
    id: ID
    name: String
    stops: [String]
  }

  type AirQuality {
    city: String
    index: Int
    status: String
  }

  type EnergyUsage {
    district: String
    consumption: Float
    renewable: Float
  }

  type Query {

    # Données mobilité
    lines: [Line]
    traffic: Traffic

    # Données qualité de l’air (SOAP simulé)
    airQuality(city: String!): AirQuality

    # Énergie
    energy(district: String!): EnergyUsage
  }
`);
