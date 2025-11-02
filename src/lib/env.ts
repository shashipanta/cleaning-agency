import 'dotenv/config';

if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL not found. Check your .env file.");
}

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL!,
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET!,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL!,
};
