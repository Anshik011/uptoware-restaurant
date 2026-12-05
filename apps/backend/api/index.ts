import type { IncomingMessage, ServerResponse } from 'node:http';
import { createNestApp } from '../src/main';

let cachedHandler:
  | ((req: IncomingMessage, res: ServerResponse) => void)
  | null = null;

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
) {
  if (!cachedHandler) {
    const app = await createNestApp();
    cachedHandler = app.getHttpAdapter().getInstance();
  }
  return cachedHandler(req, res);
}
