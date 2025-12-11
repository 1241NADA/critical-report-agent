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

const server = new grpc.Server();

const teamPositions = {
  team1: { latitude: "36.8065", longitude: "10.1815" },
  team2: { latitude: "36.8000", longitude: "10.2000" }
};

function ReportIncident(call, callback) {
  console.log("🚨 Incident reçu :", call.request);

  callback(null, {
    received: true,
    message: `Incident "${call.request.type}" signalé à ${call.request.location}`
  });
}

function GetTeamLocation(call, callback) {
  const id = call.request.teamId;
  const loc = teamPositions[id] || { latitude: "0", longitude: "0" };

  callback(null, {
    teamId: id,
    latitude: loc.latitude,
    longitude: loc.longitude
  });
}

server.addService(emergencyPackage.EmergencyService.service, {
  ReportIncident,
  GetTeamLocation
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC Emergency service running on port 50051 🚑");
    server.start();
  }
);
