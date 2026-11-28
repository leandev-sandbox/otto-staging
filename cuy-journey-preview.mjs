import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

createServer(async (request, response) => {
  response.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (request.url === "/") {
    response.end("Cuy staging journey preview\n");
    return;
  }
  if (request.method === "GET" && /^\/journey-[a-f0-9-]{36}\.txt$/.test(request.url ?? "")) {
    const marker = await readFile(new URL(`.${request.url}`, import.meta.url)).catch(() => null);
    if (marker) {
      response.end(marker);
      return;
    }
  }
  response.writeHead(404).end("Marker not found\n");
}).listen(4173, "0.0.0.0");
