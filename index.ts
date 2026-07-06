const port = Number(process.env.PORT ?? 3000);

const server = Bun.serve({
  port,
  fetch(_req) {
    return new Response(`bun-with-pkgjson (Bun.serve) — listening on ${port}\n`);
  },
});

console.log(`bun-with-pkgjson listening on ${server.port}`);
