import { ApolloServer } from "apollo-server-micro";
import { schema } from "@/graphql/schema";
import Cors from "micro-cors";

const cors = Cors()
const apolloServer = new ApolloServer({ schema });
const apolloStart = apolloServer.start();

export default cors(async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.end();
    return false;
  }
  await apolloStart;
  await apolloServer.createHandler({ path: "/api/graphql" })(req, res);
});

export const config = {
  api: {
    bodyParser: false,
  },
};