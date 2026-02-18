import { MongoClient } from "mongodb";

export async function GET() {
  let client;
  try {
    const envNames = ["MONGO_URL", "MONGODB_URI", "MONGO_URI", "DATABASE_URL", "NEXT_PUBLIC_MONGO_URL"];
    const usedEnvName = envNames.find((n) => process.env[n]);
    const mongoUrl = usedEnvName ? process.env[usedEnvName] : undefined;
    if (!mongoUrl) {
      return new Response(JSON.stringify({ error: "No MongoDB connection string configured. Set one of: " + envNames.join(", ") }), { status: 500 });
    }

    client = new MongoClient(mongoUrl, { serverApi: { version: "1" } });
    await client.connect();
    const db = client.db();
    const collections = await db.listCollections().toArray();
    const colNames = collections.map((c) => c.name);
    const masked = typeof mongoUrl === "string" ? (mongoUrl.length > 40 ? mongoUrl.slice(0, 20) + "..." + mongoUrl.slice(-10) : mongoUrl) : "<unknown>";
    return new Response(JSON.stringify({ ok: true, db: db.databaseName, collections: colNames, usedEnv: usedEnvName, connection: masked }), { status: 200 });
  } catch (err) {
    console.error("/api/debug-connection error:", err);
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  } finally {
    try {
      if (client) await client.close();
    } catch (e) {
      console.error("Error closing client:", e);
    }
  }
}


