import { Client } from "cassandra-driver";

export const connectCassandra = async () => {
  const contactPoints = process.env.CASSANDRA_CONTACT_POINTS?.split(",") || [
    "127.0.0.1",
  ];
  const localDataCenter =
    process.env.CASSANDRA_LOCAL_DATACENTER || "datacenter1";
  const keyspace = process.env.CASSANDRA_KEYSPACE || "ecommerce";

  const client = new Client({
    contactPoints,
    localDataCenter,
    keyspace,
  });

  try {
    await client.connect();
    console.log("✅ Cassandra connected successfully!");
  } catch (err) {
    console.error("❌ Cassandra connection error:", err);
    throw err;
  }

  return client;
};
