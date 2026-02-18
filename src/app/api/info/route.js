import { MongoClient } from "mongodb";

export async function GET() {
  let client;
  try {
    const envNames = ["MONGO_URL", "MONGODB_URI", "MONGO_URI", "DATABASE_URL", "NEXT_PUBLIC_MONGO_URL"];
    const usedEnvName = envNames.find((n) => process.env[n]);   
    const mongoUrl = usedEnvName ? process.env[usedEnvName] : undefined;
    if (!mongoUrl) return new Response(JSON.stringify({ error: "No MongoDB connection string configured." }), { status: 500 });

    client = new MongoClient(mongoUrl, { serverApi: { version: "1" } });
    await client.connect();
    const db = client.db();
    return new Response(JSON.stringify({ ok: true, usedEnvName, db: db.databaseName }), { status: 200 });
  } catch (err) {
    console.error("/api/info error:", err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  } finally {
    try { if (client) await client.close(); } catch {}
  }
}


