import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
export async function POST(request) {
  const email = (await request.text()).trim().toLowerCase();
  if (
    email.length > 254 ||
    !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
    email.split("@").length !== 2
  )
    return new Response(null, { status: 400 });
  await mkdir(".subscribers", { recursive: true, mode: 0o700 });
  await writeFile(
    ".subscribers/" + createHash("sha256").update(email).digest("hex"),
    email,
    { mode: 0o600 },
  );
  return new Response(null, { status: 204 });
}
