const axios = require("axios");
const soap = require("soap");

// URL du WSDL du service SOAP
const SOAP_URL = "http://localhost:3002/wsdl?wsdl";

module.exports = {

  // ---- Mobilité (REST) ----
  lines: async () => {
    const res = await axios.get("http://localhost:3001/lines");
    return res.data;
  },

  traffic: async () => {
    const res = await axios.get("http://localhost:3001/traffic");
    return res.data;
  },

  // ---- Qualité de l'air (SOAP) ----
airQuality: async ({ city }) => {
  try {
    const client = await soap.createClientAsync(SOAP_URL);
    const result = await client.getAQIAsync({ zone: city });

    return {
      city,
      index: result[0].aqi,
      status: result[0].aqi > 100 ? "Bad" : "Good"
    };

  } catch (error) {
    console.error("SOAP error:", error.message);

    return {
      city,
      index: -1,
      status: "Unavailable"
    };
  }
}
};
