const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.join(__dirname, "proto", "emergency.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const grpcObject = grpc.loadPackageDefinition(packageDef);
const emergencyPackage = grpcObject.emergency;

const client = new emergencyPackage.EmergencyService(
  "127.0.0.1:50051",
  grpc.credentials.createInsecure()
);

// Test 1: Report Incident
client.ReportIncident(
  {
    type: "fire",
    location: "Rue de Marseille, Tunis",
    description: "Incendie"
  },
  (err, response) => {
    console.log("ReportIncident:", response);
  }
);

// Test 2: Get Team Location
client.GetTeamLocation({ teamId: "team1" }, (err, response) => {
  console.log("Team 1 location:", response);
});
