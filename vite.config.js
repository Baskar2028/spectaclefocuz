import { defineConfig, loadEnv } from "vite";
import chat from "./api/chat.js";
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), "GROQ_"));
  return {
    cacheDir: "node_modules/.vite-spectacle-focuz",
    plugins: [
      {
        name: "local-chat",
        configureServer(server) {
          server.middlewares.use("/api/chat", async (req, res) => {
            let data = "";
            for await (const chunk of req) {
              data += chunk;
              if (data.length > 5000) {
                res.writeHead(413).end();
                return;
              }
            }
            try {
              req.body = JSON.parse(data || "{}");
            } catch {
              res.writeHead(400).end();
              return;
            }
            res.status = (n) => {
              res.statusCode = n;
              return res;
            };
            res.json = (value) => {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(value));
            };
            await chat(req, res);
          });
        },
      },
    ],
  };
});
