// prod-server.ts
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env.local file from the frontend directory
const envPath = path.resolve(__dirname, '.env.local');
dotenv.config({ path: envPath });

import { nextStart } from 'next/dist/cli/next-start';

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
console.log(`Starting server on port ${port}`);
nextStart({ port });
