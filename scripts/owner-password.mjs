// Makes the OWNER_PASSWORD_HASH value for the owner dashboard.
//   npm run owner:password
// Type the password when asked (it is not shown). Paste the printed line into the
// server's environment variables. The password itself is never stored anywhere.
import { randomBytes, scryptSync } from "node:crypto";
import readline from "node:readline";

const N = 32768, r = 8, p = 1, keylen = 32;

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => {
      if (s.startsWith(question)) rl.output.write(s);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const password = await ask("New owner password: ");
if (password.length < 12) {
  console.error("Please use at least 12 characters (a short phrase of several words is easiest to remember).");
  process.exit(1);
}
if ((await ask("Type it again: ")) !== password) {
  console.error("The two passwords did not match. Nothing was made.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password.normalize("NFKC"), salt, keylen, { N, r, p, maxmem: 256 * N * r });
console.log("\nSet this as OWNER_PASSWORD_HASH:\n");
console.log(`scrypt:${N}:${r}:${p}:${salt.toString("base64url")}:${hash.toString("base64url")}\n`);
