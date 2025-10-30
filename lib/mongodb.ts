import mongoose, { Connection } from "mongoose";

/**
 * Global type declaration for MongoDB connection caching
 * This prevents TypeScript errors when accessing global properties
 */
declare global {
  // eslint-disable-next-line no-var
  var mongoose: {
    conn: Connection | null;
    promise: Promise<Connection> | null;
  };
}

// MongoDB connection string from environment variables
const MONGODB_URI = process.env.MONGODB_URI;

// Validate that MONGODB_URI is defined
if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections from growing exponentially
 * during API Route usage.
 */
let cached = global.mongoose;

// Initialize the cache if it doesn't exist
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Establishes and returns a cached MongoDB connection using Mongoose
 *
 * This function implements connection caching to:
 * - Prevent multiple connections during development (hot reloads)
 * - Reuse connections in serverless environments (API routes, server components)
 * - Improve performance by avoiding redundant connection overhead
 *
 * @returns {Promise<Connection>} A promise that resolves to a Mongoose connection
 */
async function connectDB(): Promise<Connection> {
  // Return existing connection if available
  if (cached.conn) {
    return cached.conn;
  }

  // If no connection exists, but a promise is in progress, wait for it
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Disable command buffering for faster error feedback
    };

    // Create a new connection and cache the promise
    cached.promise = mongoose.createConnection(MONGODB_URI!, opts).asPromise();
  }

  try {
    // Wait for the connection to be established
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset the promise on error so the next call attempts a new connection
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
