const crypto = require("crypto");

// Hàm tạo secret an toàn
function generateSecret(length = 64) {
  return crypto.randomBytes(length).toString("hex");
}

const secrets = {
  JWT_SECRET: generateSecret(32),
  REFRESH_TOKEN_SECRET: generateSecret(48),
  NEXTAUTH_SECRET: generateSecret(32),
  SESSION_SECRET: generateSecret(32),
};

console.log("\n🔐 GENERATED SECRETS:\n");
Object.entries(secrets).forEach(([key, value]) => {
  console.log(`${key}=${value}`);
});
console.log("\n✅ Copy các dòng trên vào file .env\n");