import fs from "fs";

const en = JSON.parse(fs.readFileSync("messages/en.json", "utf8"));

/** Fill missing keys from `en` into `loc`; keep existing locale strings where present. */
function merge(enBranch, locBranch) {
  if (
    typeof enBranch !== "object" ||
    enBranch === null ||
    Array.isArray(enBranch)
  ) {
    return locBranch ?? enBranch;
  }
  const out = { ...(typeof locBranch === "object" && locBranch !== null ? locBranch : {}) };
  for (const k of Object.keys(enBranch)) {
    if (!(k in out)) {
      out[k] = enBranch[k];
    } else if (
      typeof enBranch[k] === "object" &&
      enBranch[k] !== null &&
      !Array.isArray(enBranch[k]) &&
      typeof out[k] === "object" &&
      out[k] !== null &&
      !Array.isArray(out[k])
    ) {
      out[k] = merge(enBranch[k], out[k]);
    }
  }
  return out;
}

for (const file of ["hi-in.json", "id-id.json", "de-de.json", "it-it.json"]) {
  const path = `messages/${file}`;
  const loc = JSON.parse(fs.readFileSync(path, "utf8"));
  const merged = merge(en, loc);
  fs.writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`);
  console.log("merged →", path);
}
