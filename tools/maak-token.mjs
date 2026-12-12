// Maakt een MusicKit-ontwikkelaarstoken (geldig tot 6 maanden).
// Gebruik:  node tools/maak-token.mjs <pad-naar-AuthKey.p8> <KEY_ID> <TEAM_ID> [https://jouw-site.netlify.app]
// Het optionele webadres beperkt het token tot jouw site, zodat anderen het niet kunnen gebruiken.
import { readFileSync } from "node:fs";
import { createPrivateKey, sign } from "node:crypto";

const [keyPath, keyId, teamId, origin] = process.argv.slice(2);
if (!keyPath || !keyId || !teamId) {
  console.error("Gebruik: node tools/maak-token.mjs <AuthKey.p8> <KEY_ID> <TEAM_ID> [webadres]");
  process.exit(1);
}
const b64 = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const header = { alg: "ES256", kid: keyId };
const payload = { iss: teamId, iat: now, exp: now + 180 * 24 * 3600 };
if (origin) payload.origin = [origin.replace(/\/$/, "")];

const data = `${b64(header)}.${b64(payload)}`;
const key = createPrivateKey(readFileSync(keyPath));
const sig = sign("sha256", Buffer.from(data), { key, dsaEncoding: "ieee-p1363" }).toString("base64url");
console.log(`${data}.${sig}`);
console.error(`\nGeldig tot ${new Date(payload.exp * 1000).toLocaleDateString("nl-NL")}. Plak de regel hierboven in de app.`);
