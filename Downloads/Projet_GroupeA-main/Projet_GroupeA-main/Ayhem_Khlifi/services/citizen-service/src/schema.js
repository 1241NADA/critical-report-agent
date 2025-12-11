const { gql } = require("graphql-tag")

const typeDefs = gql`
  type Query {
    citizens(limit: Int): [Citizen!]!
    citizen(citizenId: String!): Citizen
    services(category: String, limit: Int): [Service!]!
    service(serviceId: String!): Service
    events(category: String, upcoming: Boolean): [Event!]!
    event(eventId: String!): Event
    nearbyServices(latitude: Float!, longitude: Float!, radiusKm: Float): [Service!]!
    upcomingEvents(daysAhead: Int): [Event!]!
    citizenServices(citizenId: String!): [Service!]!
    citiesList: [String!]!
  }

  type Mutation {
    createCitizen(input: CitizenInput!): Citizen!
    updateCitizen(citizenId: String!, input: CitizenUpdateInput!): Citizen!
    deleteCitizen(citizenId: String!): Boolean!
    
    createService(input: ServiceInput!): Service!
    updateService(serviceId: String!, input: ServiceUpdateInput!): Service!
    deleteService(serviceId: String!): Boolean!
    
    createEvent(input: EventInput!): Event!
    updateEvent(eventId: String!, input: EventUpdateInput!): Event!
    deleteEvent(eventId: String!): Boolean!
    registerForEvent(citizenId: String!, eventId: String!): Event!
    unregisterFromEvent(citizenId: String!, eventId: String!): Event!
  }

  type Citizen {
    citizenId: String!
    firstName: String
    lastName: String
    email: String
    phone: String
    location: Location!
    registeredServices: [String!]!
    preferences: Preferences!
    services: [Service!]!
    createdAt: String!
  }

  type Service {
    serviceId: String!
    name: String!
    category: String!
    description: String
    location: Location!
    phone: String
    website: String
    email: String
    hours: Hours
    rating: Float
    reviews: Int
    tags: [String!]!
    distance: Float
  }

  type Event {
    eventId: String!
    title: String!
    description: String
    category: String!
    startDate: String!
    endDate: String!
    location: Location!
    organizer: String
    capacity: Int!
    registeredCount: Int
    isFree: Boolean!
    price: Float
    tags: [String!]!
    daysUntilEvent: Int
  }

  type Location {
    latitude: Float!
    longitude: Float!
    address: String
    zone: String
    venue: String
  }

  type Hours {
    monday: String
    tuesday: String
    wednesday: String
    thursday: String
    friday: String
    saturday: String
    sunday: String
  }

  type Preferences {
    alertNotifications: Boolean!
    newsletterSubscribed: Boolean!
    language: String!
  }

  input CitizenInput {
    citizenId: String!
    firstName: String!
    lastName: String!
    email: String!
    phone: String
    location: LocationInput!
    preferences: PreferencesInput
  }

  input CitizenUpdateInput {
    firstName: String
    lastName: String
    email: String
    phone: String
    location: LocationInput
    preferences: PreferencesInput
  }

  input ServiceInput {
    serviceId: String!
    name: String!
    category: String!
    description: String
    location: LocationInput!
    phone: String
    website: String
    email: String
    hours: HoursInput
    tags: [String!]
  }

  input ServiceUpdateInput {
    name: String
    category: String
    description: String
    location: LocationInput
    phone: String
    website: String
    email: String
    hours: HoursInput
    tags: [String!]
  }

  input EventInput {
    eventId: String!
    title: String!
    description: String
    category: String!
    startDate: String!
    endDate: String!
    location: LocationInput!
    organizer: String
    capacity: Int!
    isFree: Boolean!
    price: Float
    tags: [String!]
  }

  input EventUpdateInput {
    title: String
    description: String
    category: String
    startDate: String
    endDate: String
    location: LocationInput
    organizer: String
    capacity: Int
    isFree: Boolean
    price: Float
    tags: [String!]
  }

  input LocationInput {
    latitude: Float!
    longitude: Float!
    address: String
    zone: String
    venue: String
  }

  input HoursInput {
    monday: String
    tuesday: String
    wednesday: String
    thursday: String
    friday: String
    saturday: String
    sunday: String
  }

  input PreferencesInput {
    alertNotifications: Boolean
    newsletterSubscribed: Boolean
    language: String
  }
`

module.exports = typeDefs
