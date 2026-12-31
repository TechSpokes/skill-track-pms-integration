/* global process */
/**
 * Writes the root marketplace files from the plugin files in packaging/, or checks them with --check.
 * @why Marketplaces read the repository root, while release ZIPs are built from packaging/. One source keeps the block on execute-request identical.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const claude = read("packaging/claude-plugin/.claude-plugin/plugin.json");
const codex = read("packaging/codex-plugin/.codex-plugin/plugin.json");
const owner = { name: "TechSpokes", email: "contact@techspokes.com" };

const files = {
  ".claude-plugin/marketplace.json": {
    name: "techspokes-track-pms",
    owner,
    description: "Tools for developers who work with the Track PMS API. Independent, not made or endorsed by Track.",
    plugins: [{
      ...claude,
      source: "./",
      category: "development",
      mcpServers: read("packaging/claude-plugin/.mcp.json").mcpServers,
      hooks: read("packaging/claude-plugin/hooks/hooks.json").hooks
    }]
  },
  ".agents/plugins/marketplace.json": {
    name: "techspokes-track-pms",
    interface: { displayName: "TechSpokes for Track PMS" },
    plugins: [{
      name: codex.name,
      source: { source: "local", path: "./" },
      policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
      category: "Developer Tools"
    }]
  },
  ".codex-plugin/plugin.json": { ...codex, mcpServers: "./packaging/codex-plugin/.mcp.json" }
};

const check = process.argv.includes("--check");
let stale = false;
for (const [file, value] of Object.entries(files)) {
  const target = path.join(root, file);
  const text = `${JSON.stringify(value, null, 2)}\n`;
  if (!check) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  } else if (!fs.existsSync(target) || fs.readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== text) {
    console.error(`${file} is out of date. Run npm run marketplace:sync.`);
    stale = true;
  }
}
if (stale) {
  process.exit(1);
}
console.log(check ? "Marketplace files match the plugins." : "Marketplace files written.");
