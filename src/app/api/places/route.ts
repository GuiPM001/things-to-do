import { createClient, RedisClientType } from "redis";
import { NextResponse } from "next/server";

let client: RedisClientType | null = null;

async function getRedisClient() {
  if (!client) {
    client = createClient({ url: process.env.REDIS_URL });
    client.on("error", (err) => console.log("Redis Client Error", err));
    await client.connect();
  }
  return client;
}

export async function GET() {
  try {
    const redis = await getRedisClient();
    const value = await redis.get("places-app-data");
    
    const data = value ? JSON.parse(value.toString()) : [];
    return NextResponse.json(data);
  } catch (error) {
    console.error("Redis GET error:", error);
    return NextResponse.json({ error: "Failed to fetch from Redis" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const redis = await getRedisClient();
    
    const dataToSave = body.items || body;
    await redis.set("places-app-data", JSON.stringify(dataToSave));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Redis POST error:", error);
    return NextResponse.json({ error: "Failed to save to Redis" }, { status: 500 });
  }
}
