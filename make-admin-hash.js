const bcrypt = require("bcryptjs");
const password = process.argv[2];
if (!password || password.length < 14) {
  console.error("Usage: node make-admin-hash.js \"a-long-unique-password\" (minimum 14 characters)");
  process.exit(1);
}
bcrypt.hash(password, 12).then(hash => {
  console.log("\nAdd this value to ADMIN_PASSWORD_HASH in your .env file:\n");
  console.log(hash);
});
