import { config } from 'dotenv'

import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import * as schema from './schema.ts'

config()

if(!process.env.DATABASE_URL){
  throw new Error("Database URL not found")
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})
export const db = drizzle(pool, { schema })
