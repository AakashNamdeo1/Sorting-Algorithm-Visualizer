import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "5mb" }));

  // Helper function to execute Python backend script
  const runPythonScript = (payload: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      const pythonProcess = spawn("python3", [
        path.join(__dirname, "python_backend", "runner.py")
      ]);

      let stdoutData = "";
      let stderrData = "";

      pythonProcess.stdout.on("data", (data) => {
        stdoutData += data.toString();
      });

      pythonProcess.stderr.on("data", (data) => {
        stderrData += data.toString();
      });

      pythonProcess.on("close", (code) => {
        if (code !== 0 && !stdoutData) {
          return reject(new Error(`Python process exited with code ${code}: ${stderrData}`));
        }
        try {
          const parsed = JSON.parse(stdoutData);
          resolve(parsed);
        } catch (err) {
          reject(new Error(`Failed to parse Python JSON output: ${stdoutData || stderrData}`));
        }
      });

      // Send JSON payload to stdin
      pythonProcess.stdin.write(JSON.stringify(payload));
      pythonProcess.stdin.end();
    });
  };

  // API Routes
  app.get("/api/python/algorithms", async (req, res) => {
    try {
      const result = await runPythonScript({ action: "list_algorithms" });
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/python/sort", async (req, res) => {
    const { algorithm, array } = req.body;
    if (!algorithm || !Array.isArray(array)) {
      return res.status(400).json({ error: "Missing 'algorithm' or 'array' parameters." });
    }

    try {
      const result = await runPythonScript({
        action: "sort",
        algorithm,
        array
      });
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/python/compare_all", async (req, res) => {
    const { algorithms, array } = req.body;
    if (!Array.isArray(algorithms) || !Array.isArray(array)) {
      return res.status(400).json({ error: "Missing 'algorithms' array or 'array' parameters." });
    }

    try {
      const results = await Promise.all(
        algorithms.map((algo) =>
          runPythonScript({
            action: "sort",
            algorithm: algo,
            array
          })
        )
      );
      res.json({ comparisons: results });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/python/run_custom_code", async (req, res) => {
    const { code, array } = req.body;
    if (!code || !Array.isArray(array)) {
      return res.status(400).json({ error: "Missing 'code' string or 'array' parameters." });
    }

    try {
      const result = await runPythonScript({
        action: "custom",
        code,
        array
      });
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Python Sorting Visualizer Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
