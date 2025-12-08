
import { defineConfig } from 'drizzle-kit'


if(!process.env.DATABASE_URL){
  throw new Error('DB URL not found')
}

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
})
