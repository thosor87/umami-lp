import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

// Fork-Anpassung (LILAPIXEL): Migrationen laufen über die direkte Neon-Verbindung
// (DIRECT_DATABASE_URL, ohne Pooler), sonst über DATABASE_URL.
export default defineConfig({
  datasource: {
    url: process.env.DIRECT_DATABASE_URL || env('DATABASE_URL'),
  },
});
