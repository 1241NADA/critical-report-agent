const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

// Charger le fichier proto
const PROTO_PATH = path.join(__dirname, "../proto/emergency.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const emergencyProto = grpc.loadPackageDefinition(packageDefinition).emergency;

// Base de données en mémoire
const alerts = [
  {
    id: uuidv4(),
    type: "accident",
    location: "Downtown",
    severity: "high",
    description: "Collision entre deux bus"
  }
];

// Implémentation des méthodes RPC
const emergencyService = {
  GetAlerts: (_, callback) => {
    callback(null, { alerts });
  },

  AddAlert: (call, callback) => {
    const newAlert = call.request.alert;
    newAlert.id = uuidv4();
    alerts.push(newAlert);

    callback(null, { message: "Alerte ajoutée avec succès" });
  }
};

// Démarrer le serveur gRPC
function main() {
  const server = new grpc.Server();
  server.addService(emergencyProto.EmergencyService.service, emergencyService);
  server.bindAsync("0.0.0.0:50051", grpc.ServerCredentials.createInsecure(), () => {
    server.start();
    console.log("🚨 Emergency gRPC Server running on port 50051");
  });
}

main();
