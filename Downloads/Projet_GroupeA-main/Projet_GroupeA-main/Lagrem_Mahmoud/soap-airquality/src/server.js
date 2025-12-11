const http = require("http");
const fs = require("fs");
const soap = require("soap");

const PORT = process.env.PORT || 3002;

// Déclarer les AQI UNE SEULE FOIS
const AQI_DATA = {
  CentreVille: 120,
  Nord: 80,
  Sud: 60,
  Est: 150,
  Ouest: 40
};

const service = {
  AirQualityService: {
    AirQualityServiceSoapPort: {
      
      getAQI(args) {
        const zone = args.zone || "CentreVille";
        return { aqi: AQI_DATA[zone] || "Area not found" };
      },

      getPollutants(args) {
        return {
          CO2: "410",
          NO2: "28",
          O3: "18",
          PM25: "35"
        };
      },

      compareZones(args) {
        const { zoneA, zoneB } = args;

        const better = AQI_DATA[zoneA] < AQI_DATA[zoneB] ? zoneA : zoneB;

        return { betterZone: better };
      }
    }
  }
};

const wsdl = fs.readFileSync(__dirname + "/air.wsdl", "utf8");

const server = http.createServer((req, res) => {
  res.end("Air Quality SOAP Service");
});

server.listen(PORT, () => {
  soap.listen(server, "/wsdl", service, wsdl);
  console.log(`SOAP Air Quality service running at http://localhost:${PORT}/wsdl?wsdl`);
});
