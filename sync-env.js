const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ENV_PATH = path.join(process.cwd(), ".env");
const ENV_EXAMPLE_PATH = path.join(process.cwd(), ".env.example");

// ===============================
// 🔐 Generate secure secrets
// ===============================
function generateSecret(length = 32) {
  return crypto.randomBytes(length).toString("hex");
}

// ===============================
// 📌 Default required variables
// ===============================
const REQUIRED_VARS = {
  DATABASE_URL: "mysql://cms_user:cms_password@localhost:3306/cms_db",

  JWT_SECRET: () => generateSecret(32),
  REFRESH_TOKEN_SECRET: () => generateSecret(48),
  NEXTAUTH_SECRET: () => generateSecret(32),
  SESSION_SECRET: () => generateSecret(32),
};

// ===============================
// 📄 Parse env (safe)
// ===============================
function parseEnv(content = "") {
  const result = {};

  content.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    const index = trimmed.indexOf("=");
    if (index === -1) return;

    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim();

    result[key] = value;
  });

  return result;
}

// ===============================
// 🧾 Convert object → env string
// ===============================
function toEnvString(obj) {
  return Object.entries(obj)
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
}

// ===============================
// 🧠 should replace logic
// ===============================
function shouldReplace(value) {
  if (!value) return true;

  return [
    "replace_with_",
    "<generated_",
    "undefined",
    "null",
    "",
  ].some((p) => value.includes(p));
}

// ===============================
// 🔄 merge .env (SAFE preserve)
// ===============================
function mergeEnv(current, required) {
  const merged = { ...current };

  for (const [key, value] of Object.entries(required)) {
    const existing = merged[key];

    if (shouldReplace(existing)) {
      merged[key] =
        typeof value === "function" ? value() : value;
    }
  }

  return merged;
}

// ===============================
// 🔁 merge example (keep placeholders)
// ===============================
function mergeExample(current, required) {
  const merged = { ...current };

  for (const key of Object.keys(required)) {
    if (!merged[key]) {
      merged[key] = `<generated_${key}>`;
    }
  }

  return merged;
}

// ===============================
// 🧪 detect missing keys
// ===============================
function getMissingKeys(envData, required) {
  return Object.keys(required).filter((k) => !envData[k]);
}

// ===============================
// 🚀 MAIN
// ===============================
function main() {
  let envData = {};
  let exampleData = {};

  if (fs.existsSync(ENV_PATH)) {
    envData = parseEnv(fs.readFileSync(ENV_PATH, "utf-8"));
  }

  if (fs.existsSync(ENV_EXAMPLE_PATH)) {
    exampleData = parseEnv(fs.readFileSync(ENV_EXAMPLE_PATH, "utf-8"));
  }

  // merge safely
  const updatedEnv = mergeEnv(envData, REQUIRED_VARS);
  const updatedExample = mergeExample(exampleData, REQUIRED_VARS);

  // write back
  fs.writeFileSync(ENV_PATH, toEnvString(updatedEnv));
  fs.writeFileSync(ENV_EXAMPLE_PATH, toEnvString(updatedExample));

  // report
  const missing = getMissingKeys(envData, REQUIRED_VARS);

  console.log("✅ ENV sync completed!");
  console.log("📁 .env updated (safe merge)");
  console.log("📁 .env.example updated");

  if (missing.length) {
    console.log("\n⚠️ Missing keys added:");
    missing.forEach((k) => console.log(" - " + k));
  }

  console.log("\n🔐 Generated secrets:");
  Object.entries(updatedEnv).forEach(([k, v]) => {
    if (k.includes("SECRET")) {
      console.log(`${k}=${v}`);
    }
  });
}

main();