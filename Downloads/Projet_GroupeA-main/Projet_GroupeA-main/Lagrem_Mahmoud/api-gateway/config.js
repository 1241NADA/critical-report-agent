module.exports = {
  ORCHESTRATOR_URL: process.env.ORCHESTRATOR_URL || "http://127.0.0.1:3005",
  REST_URL: process.env.REST_URL || "http://127.0.0.1:3001",
  SOAP_URL: "http://127.0.0.1:3002/wsdl?wsdl",
  GRAPHQL_URL: process.env.GRAPHQL_URL || "http://127.0.0.1:4000/graphql",
  GRPC_URL: process.env.GRPC_URL || "127.0.0.1:50051"
};
