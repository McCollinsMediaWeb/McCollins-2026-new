import { MongoClient, ServerApiVersion } from 'mongodb'

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
}

let cachedPromise: Promise<MongoClient> | undefined

/** Lazily resolves the MongoClient so missing env vars don't break Next.js build-time module evaluation. */
function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    return Promise.reject(new Error('Please add your Mongo URI to .env.local'))
  }

  if (process.env.NODE_ENV === 'development') {
    const globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>
    }

    if (!globalWithMongo._mongoClientPromise) {
      const client = new MongoClient(uri, options)
      globalWithMongo._mongoClientPromise = client.connect()
    }
    return globalWithMongo._mongoClientPromise
  }

  if (!cachedPromise) {
    const client = new MongoClient(uri, options)
    cachedPromise = client.connect()
  }
  return cachedPromise
}

// Export a lazy Promise-compatible facade that initializes only when awaited.
const clientPromise: Promise<MongoClient> = {
  then(onFulfilled, onRejected) {
    return getClientPromise().then(onFulfilled, onRejected)
  },
  catch(onRejected) {
    return getClientPromise().catch(onRejected)
  },
  finally(onFinally) {
    return getClientPromise().finally(onFinally)
  },
  [Symbol.toStringTag]: 'Promise',
} as Promise<MongoClient>

export default clientPromise
