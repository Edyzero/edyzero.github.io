// Tells Bing and the other IndexNow search engines which pages changed.
//   node scripts/indexnow.mjs changed          before publishing: prints the changed addresses as JSON
//   node scripts/indexnow.mjs send '["…"]'     after publishing: submits them
// The key is public by design. It only proves that the sender controls the site.
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const site = process.env.SITE ?? "https://edyzero.github.io";
const endpoint = process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";
const [command, list] = process.argv.slice(2);

if (command === "changed") {
  const pages = readdirSync(root("dist"), { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /(^|\/)index\.html$/.test(file));
  const changed = await Promise.all(
    pages.map(async (file) => {
      const url = `${site}/${file.replace(/index\.html$/, "")}`;
      const live = await fetch(url).then((r) => (r.ok ? r.text() : null), () => null);
      return live === readFileSync(root(`dist/${file}`), "utf8") ? [] : [url];
    }),
  );
  console.log(JSON.stringify(changed.flat().sort()));
} else if (command === "send") {
  const urlList = JSON.parse(list);
  if (urlList.length === 0) {
    console.log("No page changed.");
    process.exit();
  }
  const key = readdirSync(root("public")).find((file) => /^[0-9a-f]{32}\.txt$/.test(file)).slice(0, -4);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site).host, key, urlList }),
  });
  console.log(`${urlList.length} pages sent. IndexNow answered ${response.status}.`);
  if (!response.ok) process.exit(1);
} else {
  console.error("Use: indexnow.mjs changed, or indexnow.mjs send '<JSON list>'");
  process.exit(1);
}
