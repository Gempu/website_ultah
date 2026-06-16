import serverModule from "../src/server";

// Vercel will compile TypeScript in API routes. This handler converts the incoming
// Vercel request into a Web Fetch Request, calls the app's server fetch handler,
// and translates the Response back to the Vercel response.
export default async function handler(req: any, res: any) {
  try {
    const proto = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["host"];
    const url = `${proto}://${host}${req.url}`;

    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers || {})) {
      if (Array.isArray(v)) v.forEach((val) => headers.append(k, String(val)));
      else if (v != null) headers.set(k, String(v));
    }

    let body: BodyInit | null = null;
    if (req.method !== "GET" && req.method !== "HEAD") {
      // Vercel may provide rawBody or parsed body. Prefer rawBody when present.
      body = (req as any).rawBody ?? (typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {}));
    }

    const request = new Request(url, {
      method: req.method,
      headers,
      body,
    });

    const server = (serverModule as any).default ?? serverModule;
    if (!server || typeof server.fetch !== "function") {
      throw new Error("Server entry does not expose a fetch(request) function");
    }

    const response: Response = await server.fetch(request, {}, {});

    // Copy status and headers
    res.statusCode = response.status;
    response.headers.forEach((value, key) => {
      // Vercel / Node may complain about certain headers; set them as-is.
      res.setHeader(key, value);
    });

    // Pipe body
  const arr = new Uint8Array(await response.arrayBuffer());
  // Buffer exists in Node runtime (Vercel). Tell TS to ignore the global Buffer type here.
  // @ts-ignore
  const buffer = Buffer.from(arr);
  res.end(buffer);
  } catch (err: any) {
    console.error("SSR handler error:", err);
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("Internal Server Error");
  }
}
