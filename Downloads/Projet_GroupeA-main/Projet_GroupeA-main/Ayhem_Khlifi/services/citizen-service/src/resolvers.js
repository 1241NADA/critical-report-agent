const Citizen = require("./models/Citizen")
const Service = require("./models/Service")
const Event = require("./models/Event")

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371 // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

const resolvers = {
  Query: {
    citizens: async (_, { limit = 100 }) => {
      return await Citizen.find().limit(limit)
    },
    citizen: async (_, { citizenId }) => {
      return await Citizen.findOne({ citizenId })
    },
    services: async (_, { category, limit = 100 }) => {
      const query = category ? { category } : {}
      return await Service.find(query).limit(limit)
    },
    service: async (_, { serviceId }) => {
      return await Service.findOne({ serviceId })
    },
    events: async (_, { category, upcoming }) => {
      const query = {}
      if (category) query.category = category
      if (upcoming) query.startDate = { $gte: new Date() }
      return await Event.find(query).sort({ startDate: 1 })
    },
    event: async (_, { eventId }) => {
      return await Event.findOne({ eventId })
    },
    nearbyServices: async (_, { latitude, longitude, radiusKm = 5 }) => {
      const services = await Service.find()
      return services
        .filter((service) => {
          const distance = calculateDistance(latitude, longitude, service.location.latitude, service.location.longitude)
          return distance <= radiusKm
        })
        .map((service) => {
          const distance = calculateDistance(latitude, longitude, service.location.latitude, service.location.longitude)
          return { ...service.toObject(), distance }
        })
    },
    upcomingEvents: async (_, { daysAhead = 7 }) => {
      const now = new Date()
      const futureDate = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000)
      return await Event.find({
        startDate: { $gte: now, $lte: futureDate },
      }).sort({ startDate: 1 })
    },
    citizenServices: async (_, { citizenId }) => {
      const citizen = await Citizen.findOne({ citizenId })
      if (!citizen) return []
      return await Service.find({ serviceId: { $in: citizen.registeredServices } })
    },
    citiesList: async () => {
      return ["Downtown", "North District", "South District", "East Side", "West Area"]
    },
  },

  Mutation: {
    createCitizen: async (_, { input }) => {
      const citizen = new Citizen(input)
      return await citizen.save()
    },
    updateCitizen: async (_, { citizenId, input }) => {
      return await Citizen.findOneAndUpdate({ citizenId }, input, { new: true })
    },
    deleteCitizen: async (_, { citizenId }) => {
      const result = await Citizen.findOneAndDelete({ citizenId })
      return !!result
    },

    createService: async (_, { input }) => {
      const service = new Service(input)
      return await service.save()
    },
    updateService: async (_, { serviceId, input }) => {
      return await Service.findOneAndUpdate({ serviceId }, input, { new: true })
    },
    deleteService: async (_, { serviceId }) => {
      const result = await Service.findOneAndDelete({ serviceId })
      return !!result
    },

    createEvent: async (_, { input }) => {
      const event = new Event(input)
      return await event.save()
    },
    updateEvent: async (_, { eventId, input }) => {
      return await Event.findOneAndUpdate({ eventId }, input, { new: true })
    },
    deleteEvent: async (_, { eventId }) => {
      const result = await Event.findOneAndDelete({ eventId })
      return !!result
    },
    registerForEvent: async (_, { citizenId, eventId }) => {
      await Citizen.findOneAndUpdate({ citizenId }, { $addToSet: { registeredServices: eventId } })
      const event = await Event.findOneAndUpdate({ eventId }, { $inc: { registeredCount: 1 } }, { new: true })
      return event
    },
    unregisterFromEvent: async (_, { citizenId, eventId }) => {
      await Citizen.findOneAndUpdate({ citizenId }, { $pull: { registeredServices: eventId } })
      const event = await Event.findOneAndUpdate({ eventId }, { $inc: { registeredCount: -1 } }, { new: true })
      return event
    },
  },

  Citizen: {
    services: async (citizen) => {
      return await Service.find({ serviceId: { $in: citizen.registeredServices } })
    },
  },

  Event: {
    daysUntilEvent: (event) => {
      const now = new Date()
      const eventDate = new Date(event.startDate)
      return Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24))
    },
  },
}

module.exports = resolvers
