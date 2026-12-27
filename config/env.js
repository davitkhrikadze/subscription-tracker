import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

// The QStash dev server unpacks a .zip with `tar`. In Git Bash that resolves to
// GNU tar, which fails on "C:" paths, so make Windows' own tar come first.
if (process.platform === 'win32' && process.env.QSTASH_DEV === 'true') {
  process.env.PATH = `${process.env.SystemRoot}\\System32;${process.env.PATH}`;
}

export const {
  PORT,
  SERVER_URL,
  NODE_ENV,
  DB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  ARCJET_ENV,
  ARCJET_KEY,
  QSTASH_URL,
  QSTASH_TOKEN,
  QSTASH_CURRENT_SIGNING_KEY,
  QSTASH_NEXT_SIGNING_KEY,
  EMAIL_PASSWORD,
} = process.env;
