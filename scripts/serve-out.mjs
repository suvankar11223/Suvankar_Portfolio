import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve("out");
const port = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const COMPRESSIBLE = new Set([".html", ".js", ".css", ".svg", ".xml", ".txt", ".json"]);

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const candidate = path.join(root, clean);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  if (fs.existsSync(candidate + ".html")) return candidate + ".html";
  const indexCandidate = path.join(candidate, "index.html");
  if (fs.existsSync(indexCandidate)) return indexCandidate;
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url || "/");
  if (!filePath) {
    const notFound = path.join(root, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (fs.existsSync(notFound)) fs.createReadStream(notFound).pipe(res);
    else res.end("Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME[ext] || "application/octet-stream";
  const data = fs.readFileSync(filePath);
  const acceptGzip = (req.headers["accept-encoding"] || "").includes("gzip");

  if (acceptGzip && COMPRESSIBLE.has(ext)) {
    const gz = zlib.gzipSync(data);
    res.writeHead(200, {
      "Content-Type": mime,
      "Content-Encoding": "gzip",
      "Cache-Control": filePath.includes("_next") ? "public, max-age=31536000, immutable" : "no-cache",
    });
    res.end(gz);
  } else {
    res.writeHead(200, {
      "Content-Type": mime,
      "Cache-Control": filePath.includes("_next") ? "public, max-age=31536000, immutable" : "no-cache",
    });
    res.end(data);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving out/ with gzip on http://127.0.0.1:${port}`);
});
