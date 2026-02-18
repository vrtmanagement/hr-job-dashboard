import { MongoClient } from "mongodb";

export async function POST(req) {
  let client;
  try {
    const { field, value } = await req.json();
    if (!field || !value) {
      return new Response(JSON.stringify({ error: "field and value required" }), { status: 400 });
    }
    if (!["email", "phone"].includes(field)) {
      return new Response(JSON.stringify({ error: "invalid field" }), { status: 400 });
    }

    const envNames = ["MONGO_URL", "MONGODB_URI", "MONGO_URI", "DATABASE_URL", "NEXT_PUBLIC_MONGO_URL"];
    const usedEnvName = envNames.find((n) => process.env[n]);
    const mongoUrl = usedEnvName ? process.env[usedEnvName] : undefined;
    if (!mongoUrl) {
      return new Response(JSON.stringify({ error: "No MongoDB connection string configured" }), { status: 500 });
    }

    client = new MongoClient(mongoUrl, { serverApi: { version: "1" } });
    await client.connect();
    const db = client.db();
    const col = db.collection("applications");
    const query = {};
    query[field] = value;
    const existing = await col.findOne(query);
    return new Response(JSON.stringify({ unique: !existing, existingId: existing ? String(existing._id) : null, db: db.databaseName }), { status: 200 });
  } catch (err) {
    console.error("/api/check error:", err);
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  } finally {
    try {
      if (client) await client.close();
    } catch (e) {
      console.error("Error closing client:", e);
    }
  }
}


