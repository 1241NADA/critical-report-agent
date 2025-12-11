const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const { promisify } = require("util");

const PROTO_PATH = path.join(__dirname, "../proto/emergency.proto");
const pkgDef = protoLoader.loadSync(PROTO_PATH);
const emergencyProto = grpc.loadPackageDefinition(pkgDef).emergency;

// Client gRPC (force IPv4)
const client = new emergencyProto.EmergencyService(
  "127.0.0.1:50051",
  grpc.credentials.createInsecure()
);

// Convertir en Promises pour utiliser async/await
const getAlertsAsync = promisify(client.GetAlerts.bind(client));
const addAlertAsync = promisify(client.AddAlert.bind(client));

async function main() {
  try {
    // 1️⃣ Ajouter une alerte
    const addResponse = await addAlertAsync({
      alert: {
        type: "flood",
        location: "North Zone",
        severity: "medium",
        description: "Montée du niveau d'eau"
      }
    });
    console.log("AddAlert:", addResponse.message);

    // 2️⃣ Récupérer les alertes
    const getResponse = await getAlertsAsync({});
    console.log("Liste des alertes:", getResponse.alerts);

  } catch (err) {
    console.error("Erreur gRPC:", err);
  }
}

main();
