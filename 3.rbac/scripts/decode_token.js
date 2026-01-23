const token = process.argv[2];
if (!token) {
  console.log("Usage: node decode_token.js <token>");
  process.exit(1);
}

const parts = token.split('.');
if (parts.length !== 3) {
  console.log("Invalid token format");
  process.exit(1);
}

const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
console.log("Token Payload:");
console.log(JSON.stringify(payload, null, 2));
