import crypto from "node:crypto";

// Returns the photo linked to an email on Gravatar, or null when there is none.
// The server fetches it so neither the email nor its hash reaches visitors.
export async function fetchGravatar(email) {
  const hash = crypto
    .createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest("hex");
  const res = await fetch(
    `https://gravatar.com/avatar/${hash}?s=128&r=g&d=404`,
    { signal: AbortSignal.timeout(5000) }
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Gravatar responded with ${res.status}`);

  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) return null;
  return { type, body: Buffer.from(await res.arrayBuffer()) };
}
