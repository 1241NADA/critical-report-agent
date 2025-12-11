const http = require("http");
const fs = require("fs");
const soap = require("soap");

const PORT = 8000;

// AQI DATA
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

      // getAQI : retourne dans "return"
      getAQI(args) {
        const zone = args.zone;
        if (!zone || AQI_DATA[zone] === undefined) {
          return { return: -1 };
        }
        return { return: AQI_DATA[zone] };
      },

      // getPollutants : JSON string dans "return"
      getPollutants() {
        const pollutants = {
          CO2: "410",
          NO2: "28",
          O3: "18",
          PM25: "35"
        };
        return { return: JSON.stringify(pollutants) };
      },

      // compareZones : retourne dans "return"
      compareZones(args) {
        const z1 = args.zoneA;
        const z2 = args.zoneB;

        if (!AQI_DATA[z1] || !AQI_DATA[z2]) {
          return { return: "Invalid zone(s)" };
        }

        const better = AQI_DATA[z1] < AQI_DATA[z2] ? z1 : z2;
        return { return: better };
      }
    }
  }
};

// Load WSDL
const wsdl = fs.readFileSync(__dirname + "/../wsdl/air.wsdl", "utf8");

// HTTP Server
const server = http.createServer((req, res) => {
  res.end("SOAP Air Quality Service is running");
});

// Start server + attach SOAP
server.listen(PORT, () => {
  soap.listen(server, "/wsdl", service, wsdl);
  console.log(`🚀 SOAP server running at http://localhost:${PORT}/wsdl?wsdl`);
});
